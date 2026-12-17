"""Chuyển tiếp <prefix>/v2/* sang app Đạo Mẫu (linh-dia-viet2) khi nginx chưa có location riêng.

ASGI middleware thuần: chạy trước session/CSRF của v1, không đụng tới route của v1.
Khi nginx đã có `location /le-chua/v2/` thì request không còn tới đây nữa.
"""
import httpx

HOP = {b"host", b"connection", b"keep-alive", b"transfer-encoding", b"upgrade", b"proxy-connection", b"content-length"}


class V2Proxy:
    def __init__(self, app, prefix: str, upstream: str, label: str = "Đạo Mẫu (v2)"):
        self.app = app
        self.prefix = prefix.rstrip("/")
        self.label = label
        self.client = httpx.AsyncClient(base_url=upstream.rstrip("/"), timeout=60.0, follow_redirects=False)

    async def __call__(self, scope, receive, send):
        path = scope.get("path", "")
        if scope["type"] != "http" or not (path == self.prefix or path.startswith(self.prefix + "/")):
            return await self.app(scope, receive, send)
        body = b""
        while True:
            msg = await receive()
            body += msg.get("body", b"")
            if not msg.get("more_body"):
                break
        headers = [(k, v) for k, v in scope["headers"] if k.lower() not in HOP]
        host = dict(scope["headers"]).get(b"host", b"")
        client_ip = (scope.get("client") or ("", 0))[0]
        headers += [(b"x-forwarded-host", host), (b"x-forwarded-proto", scope.get("scheme", "http").encode()),
                    (b"x-forwarded-for", client_ip.encode())]
        url = path + ("?" + scope["query_string"].decode() if scope.get("query_string") else "")
        try:
            r = await self.client.request(scope["method"], url, content=body, headers=headers)
        except httpx.HTTPError:
            await send({"type": "http.response.start", "status": 502,
                        "headers": [(b"content-type", b"text/plain; charset=utf-8")]})
            await send({"type": "http.response.body", "body": f"{self.label} tạm thời không phản hồi.".encode()})
            return
        out = [(k, v) for k, v in r.headers.raw if k.lower() not in HOP and k.lower() != b"content-encoding"]
        content = r.content
        out.append((b"content-length", str(len(content)).encode()))
        await send({"type": "http.response.start", "status": r.status_code, "headers": out})
        await send({"type": "http.response.body", "body": content})
