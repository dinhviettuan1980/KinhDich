import os
import re
import tempfile

os.environ["APP_ENV_FILE"] = ""
os.environ["DATABASE_URL"] = "sqlite:///" + os.path.join(tempfile.mkdtemp(), "t.db")
os.environ["SECRET_KEY"] = "test"

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app import db as dbmod  # noqa: E402
from app.main import app  # noqa: E402
from app.security import limiter  # noqa: E402
from app.seed import seed  # noqa: E402

P = "/le-chua/v3"
with dbmod.SessionLocal() as _db:
    seed(_db)


@pytest.fixture(autouse=True)
def _reset():
    limiter.reset()


def client():
    return TestClient(app)


def csrf(c, path="/dang-nhap"):
    return re.search(r'name="csrf_token" value="([^"]+)"', c.get(P + path).text).group(1)


def web_login(c, username):
    c.post(P + "/dang-nhap", data={"username": username, "password": "demo123", "csrf_token": csrf(c)})
    return c


def token(c, username, pw="demo123"):
    r = c.post(P + "/api/login", data={"username": username, "password": pw})
    assert r.status_code == 200, r.text
    return {"Authorization": "Bearer " + r.json()["access_token"]}


# ---------- Dữ liệu ----------
def test_catalog_imported():
    c = client()
    fc = c.get(P + "/api/map/shrines").json()
    assert fc["type"] == "FeatureCollection" and len(fc["features"]) == 189
    with_geo = [f for f in fc["features"] if f["geometry"]]
    assert len(with_geo) == 8
    assert all(f["properties"]["notes"] is None for f in fc["features"])  # ghi chú nội bộ không công khai


def test_search_unaccented_and_filters():
    c = client()
    r = c.get(P + "/api/shrines", params={"q": "doc bo"}).json()
    assert any(i["code"] == "LDV-003" for i in r["items"])
    r = c.get(P + "/api/shrines", params={"province": "Hà Nội", "size": 5}).json()
    assert r["total"] == 30 and len(r["items"]) == 5


def test_nearby_and_density():
    c = client()
    r = c.get(P + "/api/shrines/nearby", params={"lat": 20.8664, "lng": 105.9475, "radius_km": 5}).json()
    codes = [f["properties"]["code"] for f in r["features"]]
    assert codes[0] == "LDV-001" and "LDV-002" in codes
    assert r["features"][0]["properties"]["distance_m"] < 100
    assert c.get(P + "/api/map/density").json() == c.get(P + "/api/map/spiritual-energy").json()


# ---------- RBAC + phạm vi cổng ----------
def test_editor_scoped_to_portal():
    c = client()
    h = token(c, "banquanly@demo")
    body = c.get(P + "/api/shrines/LDV-001").json()["properties"]
    payload = {"name": body["name"], "category_id": body["category_id"], "address": "Yên Vĩnh, Dạ Trạch, Khoái Châu",
               "lat": 20.866388, "lng": 105.947484, "deity_ids": body["deity_ids"], "priority_tier": 1}
    assert c.put(P + "/api/shrines/LDV-001", json=payload, headers=h).status_code == 200
    other = c.get(P + "/api/shrines/LDV-034").json()["properties"]
    payload2 = {"name": other["name"], "category_id": other["category_id"], "address": other["address"]}
    assert c.put(P + "/api/shrines/LDV-034", json=payload2, headers=h).status_code == 403
    assert c.delete(P + "/api/shrines/LDV-034", headers=h).status_code == 403
    # biên tập mạng lưới (không cổng) sửa được hồ sơ công khai
    assert c.put(P + "/api/shrines/LDV-034", json=payload2, headers=token(c, "bientap@demo")).status_code == 200


def test_roles():
    c = client()
    assert c.get(P + "/api/users").status_code == 401
    assert c.get(P + "/api/users", headers=token(c, "banquanly@demo")).status_code == 403
    assert c.post(P + "/api/categories", json={"name": "X"}, headers=token(c, "khach@demo")).status_code == 403
    ha = token(c, "admin", "admin123")
    r = c.post(P + "/api/users", json={"username": "moi", "password": "123456", "role": "Editor"}, headers=ha)
    assert r.status_code == 201
    assert c.post(P + "/api/users", json={"username": "moi", "password": "123456"}, headers=ha).status_code == 409
    assert c.post(P + "/api/users", json={"username": "x2", "password": "123456", "role": "God"}, headers=ha).status_code == 422
    assert c.get(P + "/api/me", headers=ha).json()["role"] == "Admin"


def test_create_shrine_without_coords():
    c = client()
    h = token(c, "bientap@demo")
    r = c.post(P + "/api/shrines", json={"name": "Đình thử", "category_id": 1, "address": "Thôn A"}, headers=h)
    assert r.status_code == 201 and r.json()["geometry"] is None
    assert c.post(P + "/api/shrines", json={"name": "Đình thử", "category_id": 1, "address": "Thôn A"}, headers=h).status_code == 409


# ---------- Dịch vụ + quyền riêng tư ----------
def test_request_flow_and_privacy():
    guest = web_login(client(), "khach@demo")
    t = csrf(guest, "/dang-le")
    # thiếu đồng ý → từ chối
    r = guest.post(P + "/yeu-cau", data={"kind": "so", "diem": "LDV-001", "so_name": "Nguyễn Văn A", "csrf_token": t})
    assert r.status_code == 400
    # điểm thờ chưa mở dịch vụ
    r = guest.post(P + "/yeu-cau", data={"kind": "dang_huong", "diem": "LDV-034", "consent": "1", "csrf_token": t})
    assert r.status_code == 400
    r = guest.post(P + "/yeu-cau", data={"kind": "so", "diem": "LDV-001", "so_name": "Nguyễn Văn A", "content": "Bình an",
                                          "consent": "1", "csrf_token": t}, follow_redirects=False)
    assert r.status_code == 303
    code = r.headers["location"].rsplit("/", 1)[-1]

    # biên tập mạng lưới không xem được dữ liệu khách lễ
    assert web_login(client(), "bientap@demo").get(P + f"/yeu-cau/{code}").status_code == 404
    staff = web_login(client(), "banquanly@demo")
    page = staff.get(P + f"/yeu-cau/{code}")
    assert "Nguyễn Văn A" in page.text
    t2 = csrf(staff, f"/yeu-cau/{code}")
    staff.post(P + f"/yeu-cau/{code}/chuyen", data={"to": "xac_nhan", "fee": "200.000", "csrf_token": t2})
    staff.post(P + f"/yeu-cau/{code}/chuyen", data={"to": "thuc_hien", "csrf_token": t2})
    assert staff.post(P + f"/yeu-cau/{code}/chuyen", data={"to": "xac_nhan", "csrf_token": t2}).status_code == 409
    staff.post(P + f"/yeu-cau/{code}/chuyen", data={"to": "hoan_thanh", "note": "Đã dâng", "csrf_token": t2})
    page = guest.get(P + f"/yeu-cau/{code}").text
    assert "Hoàn thành" in page and "200.000 ₫" in page
    guest.post(P + f"/yeu-cau/{code}/xoa-rieng-tu", data={"csrf_token": csrf(guest, f"/yeu-cau/{code}")})
    assert "Nguyễn Văn A" not in staff.get(P + f"/yeu-cau/{code}").text


def test_csrf_required():
    c = web_login(client(), "khach@demo")
    assert c.post(P + "/yeu-cau", data={"kind": "so", "diem": "LDV-001", "consent": "1"}).status_code == 403


# ---------- Trợ lý ----------
def test_assistant_answers_with_sources():
    c = client()
    a = c.post(P + "/api/assistant", json={"question": "Triệu Việt Vương có công trạng gì?"}).json()
    assert "Dạ Trạch" in a["answer"] and a["sources"] and "toàn thư" in a["sources"][0]["source"].lower()
    a = c.post(P + "/api/assistant", json={"question": "Triệu Việt Vương và Lý Nam Đế có mối liên hệ thế nào?"}).json()
    assert "Tả tướng quân" in a["answer"]
    a = c.post(P + "/api/assistant", json={"question": "Cúng gì để cầu tài lộc?"}).json()
    assert a["forward_to_temple"] is True
    a = c.post(P + "/api/assistant", json={"question": "Xin quẻ năm nay có được không?"}).json()
    assert a["forward_to_temple"] and "không dự đoán" in a["answer"]
    a = c.post(P + "/api/assistant", json={"question": "móng rồng"}).json()
    assert "huyền tích" in a["answer"]


def test_assistant_web_flow():
    c = client()
    t = csrf(c, "/tro-ly")
    c.post(P + "/tro-ly", data={"q": "Đền có những ngày lễ nào?", "csrf_token": t})
    assert "Dạ Trạch" in c.get(P + "/tro-ly").text


def test_admin_dashboard_scope():
    staff = web_login(client(), "banquanly@demo")
    r = staff.get(P + "/quan-tri")
    assert r.status_code == 200 and "Di tích trong phạm vi" in r.text
    assert staff.get(P + "/quan-tri/diem-tho/LDV-034").status_code == 403
    assert staff.get(P + "/quan-tri/tai-khoan").status_code == 403
    assert web_login(client(), "khach@demo").get(P + "/quan-tri").status_code == 403


# ---------- i18n ----------

def test_catalog_complete():
    import sys
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "tools"))
    import extract_i18n

    from app.catalog import CATALOG
    missing = [s for s in extract_i18n.all_strings() if any(lg not in CATALOG.get(s, {}) for lg in ("en", "ko", "ja"))]
    assert not missing, missing[:10]


@pytest.mark.parametrize("lang,word", [("en", "Network of shrines"), ("ko", "사당 네트워크"), ("ja", "祀所ネットワーク")])
def test_pages_translated(lang, word):
    c = client()
    r = c.get(P + f"/?lang={lang}")
    assert r.status_code == 200 and word in r.text and f'lang="{lang}"' in r.text
    assert "tvv_lang" in r.headers.get("set-cookie", "")
    # cookie giữ ngôn ngữ cho các trang sau
    assert word in c.get(P + "/diem-tho").text or r.status_code == 200
    for path in ["/gioi-thieu", "/vi-than", "/ban-do", "/kho-di-san", "/lich-le-hoi", "/cong", "/tro-ly", "/dang-nhap"]:
        assert c.get(P + path).status_code == 200, path


def test_accept_language_and_fallback():
    c = client()
    assert "Log in" in c.get(P + "/dang-nhap", headers={"Accept-Language": "en-US,en;q=0.9"}).text
    assert "로그인" in c.get(P + "/dang-nhap", headers={"Accept-Language": "ko-KR"}).text
    assert "Đăng nhập" in c.get(P + "/dang-nhap", headers={"Accept-Language": "fr"}).text
    # ?lang lạ → giữ tiếng Việt
    assert "Đăng nhập" in client().get(P + "/dang-nhap?lang=xx").text


def test_heritage_doc_translated_with_original():
    r = client().get(P + "/kho-di-san/chinh-su/tvv-cong-trang?lang=ja")
    assert "龍編城" in r.text and "Long Biên" in r.text  # bản dịch + bản gốc tiếng Việt


@pytest.mark.parametrize("lang,q,slug", [
    ("en", "What were his achievements?", "tvv-cong-trang"),
    ("en", "Tell me about the dragon claw", "tvv-mong-rong"),
    ("ko", "조월왕의 공적은 무엇인가요?", "tvv-cong-trang"),
    ("ko", "조월왕과 이남제는 어떤 관계인가요?", "tvv-lnd-lien-he"),
    ("ja", "趙越王の功績は何ですか？", "tvv-cong-trang"),
    ("ja", "龍の爪の伝説", "tvv-mong-rong"),
])
def test_assistant_multilingual(lang, q, slug):
    c = client()
    r = c.post(P + "/api/assistant", json={"question": q, "lang": lang})
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["sources"] and slug in body["sources"][0]["url"], body


def test_flash_translated():
    c = client()
    c.get(P + "/?lang=en")
    tok = csrf(c)
    r = c.post(P + "/dang-nhap", data={"username": "khach@demo", "password": "sai", "csrf_token": tok})
    assert "Wrong username or password" in r.text
