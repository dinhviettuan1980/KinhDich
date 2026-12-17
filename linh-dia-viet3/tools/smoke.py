import sys
from fastapi.testclient import TestClient
from app.main import app
c = TestClient(app, raise_server_exceptions=False); P = '/le-chua/v3'
bad = 0
for path in ['/','/gioi-thieu','/vi-than','/vi-than/trieu-viet-vuong','/vi-than/ly-nam-de','/diem-tho','/diem-tho?q=doc bo','/diem-tho?vi_than=2&tinh=H%C3%A0%20N%E1%BB%99i','/diem-tho/LDV-001','/diem-tho/LDV-150','/ban-do','/kho-di-san','/kho-di-san/chinh-su','/kho-di-san/than-tich/tvv-mong-rong','/kho-di-san/hinh-anh/anh-ly-nam-de','/kho-di-san?q=mong rong','/tro-ly','/lich-le-hoi','/cong','/tam-nguyen','/dang-le','/dong-hanh','/dang-nhap','/dang-ky','/api/map/shrines','/api/shrines?q=giang xa','/api/shrines/LDV-001','/api/shrines/nearby?lat=20.86&lng=105.94&radius_km=10','/api/deities','/api/deities/1','/api/heritage','/api/festivals','/api/portals','/api/categories','/api/map/density','/api/shrines/heatmap/1','/api/docs','/manifest.webmanifest']:
    r = c.get(P + path, headers={'accept': 'text/html'})
    if r.status_code != 200:
        bad += 1
        print(r.status_code, path, r.text[-600:])
print("bad", bad)
