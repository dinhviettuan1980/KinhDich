"""Chuỗi VietQR (chuẩn EMVCo / NAPAS 247) để khách quét bằng app ngân hàng và chuyển THẲNG vào tài khoản điểm thờ.
Nền tảng không đứng giữa dòng tiền: không thu hộ, không giữ tiền, không hưởng tỷ lệ công đức."""
import io

import segno


def _tlv(tag: str, value: str) -> str:
    return f"{tag}{len(value):02d}{value}"


def _crc16(data: str) -> str:
    crc = 0xFFFF
    for b in data.encode("utf-8"):
        crc ^= b << 8
        for _ in range(8):
            crc = ((crc << 1) ^ 0x1021) if crc & 0x8000 else crc << 1
            crc &= 0xFFFF
    return f"{crc:04X}"


def payload(bank_bin: str, account: str, amount: int | None = None, note: str = "") -> str:
    merchant = _tlv("00", "A000000727") + _tlv("01", _tlv("00", bank_bin) + _tlv("01", account)) + _tlv("02", "QRIBFTTA")
    s = _tlv("00", "01") + _tlv("01", "12" if amount else "11") + _tlv("38", merchant) + _tlv("53", "704")
    if amount:
        s += _tlv("54", str(int(amount)))
    s += _tlv("58", "VN")
    if note:
        s += _tlv("62", _tlv("08", note[:50]))
    s += "6304"
    return s + _crc16(s)


def svg(data: str, scale: int = 5) -> str:
    buf = io.BytesIO()
    segno.make(data, error="m").save(buf, kind="svg", scale=scale, border=2, dark="#2a1d14", xmldecl=False, svgns=True)
    return buf.getvalue().decode()
