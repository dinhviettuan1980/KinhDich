import os
import re
from datetime import date, timedelta

import pytest

os.environ["APP_ENV_FILE"] = ""


@pytest.fixture()
def app_env(tmp_path, monkeypatch):
    monkeypatch.setenv("DATABASE_URL", f"sqlite:///{tmp_path}/t.db")
    monkeypatch.setenv("DATA_DIR", str(tmp_path / "data"))
    monkeypatch.setenv("APP_PREFIX", "/le-chua/v2")
    from app import config, db as dbmod
    config.get_settings.cache_clear()
    dbmod.engine = None
    dbmod.init_engine()
    dbmod.create_all()
    from app.seed import seed
    with dbmod.SessionLocal() as s:
        seed(s)
    from app.security import limiter
    limiter.reset()
    from app.main import create_app
    yield create_app(), dbmod


@pytest.fixture()
def client(app_env):
    from fastapi.testclient import TestClient
    return TestClient(app_env[0])


def make_client(app_env):
    from fastapi.testclient import TestClient
    return TestClient(app_env[0])


P = "/le-chua/v2"


def csrf(c, path):
    html = c.get(P + path).text
    m = re.search(r'name="csrf_token" value="([^"]+)"', html)
    assert m, f"không thấy csrf trên {path}"
    return m.group(1)


def login_demo(c, login):
    tok = csrf(c, "/dang-nhap")
    r = c.post(P + "/dang-nhap/demo", data={"login": login, "csrf_token": tok}, follow_redirects=False)
    assert r.status_code == 303


def test_public_pages(client):
    for path in ["/", "/di-san", "/than-linh", "/than-linh/hang/quan_hoang", "/than-linh/hoang-muoi", "/diem-tho",
                 "/diem-tho/phu-chinh", "/diem-tho/phu-chinh/lich-su", "/diem-tho/phu-chinh/kien-truc",
                 "/diem-tho/phu-chinh/le-hoi", "/diem-tho/phu-chinh/thu-nhang", "/lich-tiec", "/lich-tiec?m=3&y=2026",
                 "/gioi-thieu", "/tim-kiem?q=Phủ", "/dich-vu", "/dich-vu/van-hau", "/dich-vu/dang-le",
                 "/dich-vu/tam-nguyen", "/dich-vu/cong-duc", "/mang-luoi", "/dang-nhap", "/dang-ky", "/healthz"]:
        r = client.get(P + path)
        assert r.status_code == 200, path
    assert "image/svg" in client.get(P + "/diem-tho/phu-chinh/qr.svg").headers["content-type"]
    assert client.get(P + "/nha-den", follow_redirects=False).status_code == 303
    assert "Hoa Trượng hội" in client.get(P + "/lich-tiec?m=3&y=2026").text


def test_search_without_diacritics(client):
    for q, expect in [("phu day", "Lễ hội Phủ Dầy"), ("PHỦ CHÍNH", "Phủ Chính"), ("hoang muoi", "Ông Hoàng Mười"),
                      ("Lie\u0303u", "Mẫu Đệ Nhất Thượng Thiên"), ("lieu hanh", "Mẫu Đệ Nhất Thượng Thiên"),
                      ("tran thi hue", "Trần Thị Huệ"), ("hoa truong", "Hoa Trượng hội"), ("dao mau thuong ngan", None)]:
        html = client.get(P + "/tim-kiem", params={"q": q}).text
        if expect:
            assert expect in html and "Không tìm thấy" not in html, q
    assert "Không tìm thấy" in client.get(P + "/tim-kiem", params={"q": "xyzxyz"}).text


def test_csrf_required(client):
    r = client.post(P + "/dang-nhap", data={"login": "x", "password": "y"})
    assert r.status_code == 403


def test_full_request_flow(app_env):
    cust, staff = make_client(app_env), make_client(app_env)
    tok = csrf(cust, "/dang-ky")
    r = cust.post(P + "/dang-ky", data={"name": "Nguyễn Văn A", "login": "a@example.com", "phone": "0911",
                                        "password": "secret1", "csrf_token": tok}, follow_redirects=False)
    assert r.status_code == 303

    # thiếu đồng ý → bị chặn
    tok = csrf(cust, "/dich-vu/dang-le")
    r = cust.post(P + "/dich-vu/gui", data={"type": "dang_le", "temple_id": "1", "subtype": "ket_hop", "date_hint": "ram",
                                           "private_text": "Cầu bình an", "csrf_token": tok}, follow_redirects=False)
    assert r.headers["location"].endswith("/dich-vu/dang-le")
    r = cust.post(P + "/dich-vu/gui", data={"type": "dang_le", "temple_id": "1", "subtype": "ket_hop", "date_hint": "ram",
                                           "private_text": "Cầu bình an", "private_consent": "1", "allow_media": "1",
                                           "csrf_token": tok}, follow_redirects=False)
    assert r.status_code == 303
    code = r.headers["location"].rsplit("/", 1)[1]
    assert code.startswith("DL-")
    assert "Mới gửi" in cust.get(P + f"/yeu-cau/{code}").text

    # khách khác không xem được
    other = make_client(app_env)
    login_demo(other, "thanhdong@demo")
    assert other.get(P + f"/yeu-cau/{code}").status_code == 404

    # nhà đền mở → đang xem + nhật ký truy cập nội dung riêng tư
    login_demo(staff, "dieuphoi@demo")
    page = staff.get(P + f"/nha-den/yeu-cau/{code}").text
    assert "Cầu bình an" in page and "Xem nội dung riêng tư" in page
    tok = csrf(staff, f"/nha-den/yeu-cau/{code}")
    # điều chỉnh phải có ghi chú
    r = staff.post(P + f"/nha-den/yeu-cau/{code}/xu-ly", data={"action": "dieu_chinh", "note": "", "csrf_token": tok})
    assert r.status_code == 400
    r = staff.post(P + f"/nha-den/yeu-cau/{code}/xu-ly",
                   data={"action": "dieu_chinh", "note": "Rằm này kín lịch, đề nghị Mùng một", "cost_vnd": "300.000",
                         "csrf_token": tok}, follow_redirects=False)
    assert r.status_code == 303

    tok = csrf(cust, f"/yeu-cau/{code}")
    assert cust.post(P + f"/yeu-cau/{code}/dong_y", data={"csrf_token": tok}, follow_redirects=False).status_code == 303
    page = cust.get(P + f"/yeu-cau/{code}").text
    assert "Đã xác nhận" in page and "300.000" in page
    assert cust.post(P + f"/yeu-cau/{code}/da-chuyen", data={"csrf_token": tok}, follow_redirects=False).status_code == 303

    tok = csrf(staff, f"/nha-den/yeu-cau/{code}")
    staff.post(P + f"/nha-den/yeu-cau/{code}/xu-ly", data={"action": "da_nhan", "csrf_token": tok})
    jpg = b"\xff\xd8\xff\xe0" + b"0" * 100
    r = staff.post(P + f"/nha-den/yeu-cau/{code}/anh", data={"csrf_token": tok}, files={"photo": ("a.jpg", jpg, "image/jpeg")},
                   follow_redirects=False)
    assert r.status_code == 303
    r = staff.post(P + f"/nha-den/yeu-cau/{code}/xu-ly", data={"action": "hoan_tat", "note": "Đã dâng lễ", "csrf_token": tok},
                   follow_redirects=False)
    assert r.status_code == 303
    page = cust.get(P + f"/yeu-cau/{code}").text
    assert "Hoàn tất" in page and "Nhà đền đã nhận" in page
    img = re.search(r'/yeu-cau/[^/]+/anh/([^"]+)"', page).group(1)
    assert cust.get(P + f"/yeu-cau/{code}/anh/{img}").status_code == 200
    assert other.get(P + f"/yeu-cau/{code}/anh/{img}").status_code == 404

    # không chuyển trạng thái sai
    r = staff.post(P + f"/nha-den/yeu-cau/{code}/xu-ly", data={"action": "xac_nhan", "csrf_token": tok})
    assert r.status_code == 409

    # tự xóa nội dung riêng tư khi quá hạn lưu trữ
    _, dbmod = app_env
    from app.models import ServiceRequest
    from app.services import purge_expired
    with dbmod.SessionLocal() as s:
        req = s.query(ServiceRequest).filter_by(code=code).one()
        req.closed_at = req.closed_at - timedelta(days=31)
        s.commit()
        assert purge_expired(s) == 1
        req = s.query(ServiceRequest).filter_by(code=code).one()
        assert req.private_text == "" and req.private_purged


def test_staff_scope_and_admin(app_env):
    c = make_client(app_env)
    login_demo(c, "khachle@demo")
    assert c.get(P + "/nha-den").status_code == 403
    assert c.get(P + "/quan-tri").status_code == 403
    s = make_client(app_env)
    login_demo(s, "thunhang@demo")
    for path in ["/nha-den", "/nha-den/yeu-cau", "/nha-den/yeu-cau?loc=da-dong", "/nha-den/lich", "/nha-den/doi-soat",
                 "/nha-den/bao-cao", "/nha-den/ho-so", "/nha-den/thu-nhang/0", "/nha-den/tu-lieu/0", "/nha-den/thu-nhang/1"]:
        assert s.get(P + path).status_code == 200, path
    # đổi tài khoản ngân hàng → mất xác minh
    _, dbmod = app_env
    from app.models import Temple
    with dbmod.SessionLocal() as db:
        t = db.query(Temple).filter_by(slug="phu-chinh").one()
        t.bank_verified = True
        db.commit()
    tok = csrf(s, "/nha-den/ho-so")
    s.post(P + "/nha-den/ho-so", data={"csrf_token": tok, "bank_bin": "970436", "bank_name": "VCB", "bank_account": "123",
                                       "bank_owner": "PHU CHINH", "services_open": "1"})
    with dbmod.SessionLocal() as db:
        assert db.query(Temple).filter_by(slug="phu-chinh").one().bank_verified is False
    # thêm thủ nhang, tư liệu, ngày lễ
    tok = csrf(s, "/nha-den/thu-nhang/0")
    r = s.post(P + "/nha-den/thu-nhang", data={"csrf_token": tok, "name": "Người thử", "publish_scope": "internal"},
               follow_redirects=False)
    assert r.status_code == 303
    assert "Người thử" not in make_client(app_env).get(P + "/diem-tho/phu-chinh/thu-nhang").text
    r = s.post(P + "/nha-den/lich/tiec", data={"csrf_token": tok, "name": "Lễ khai hạ", "lunar_month": "1", "lunar_day": "7"},
               follow_redirects=False)
    assert r.status_code == 303
    assert "Lễ khai hạ" in s.get(P + "/lich-tiec?m=1").text

    a = make_client(app_env)
    tok = csrf(a, "/dang-nhap")
    r = a.post(P + "/dang-nhap", data={"login": "admin@example.com", "password": "admin123", "csrf_token": tok},
               follow_redirects=False)
    assert r.status_code == 303
    assert a.get(P + "/quan-tri").status_code == 200
    tok = csrf(a, "/quan-tri")
    r = a.post(P + "/quan-tri/de-cu/1", data={"csrf_token": tok, "status": "chinh_thuc"}, follow_redirects=False)
    assert r.status_code == 303
    assert a.get(P + "/diem-tho/diem-tho-de-cu-1").status_code == 200


def test_lunar_and_vietqr():
    from app import lunar, vietqr
    assert lunar.lunar_to_solar(1, 1, 2026) == date(2026, 2, 17)  # Tết Bính Ngọ
    assert lunar.lunar_to_solar(1, 1, 1985) == date(1985, 1, 21)
    for d in [date(2026, 4, 24), date(2025, 7, 25), date(2023, 3, 22)]:
        lu = lunar.solar_to_lunar(d)
        assert lunar.lunar_to_solar(lu.day, lu.month, lu.year, lu.leap) == d
    assert lunar.lunar_month_length(3, 2026) in (29, 30)
    p = vietqr.payload("970436", "0123456789", 10000, "CONG DUC")
    assert p.startswith("000201") and "A000000727" in p and len(p.split("6304")[-1]) == 4
    # CRC theo chuẩn CCITT-FALSE
    assert vietqr._crc16("123456789") == "29B1"
