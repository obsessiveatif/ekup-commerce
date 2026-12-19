"""Git dizinindeki arşivin fiziksel boyutlarını ve dosya özetlerini denetle."""
import csv, hashlib, subprocess, unicodedata
from collections import Counter
from pathlib import Path

def ad(s):
    return unicodedata.normalize("NFC", s)

if Path(".git").exists():
    yollar = subprocess.check_output(["git", "ls-files", "-z"]).decode().split("\0")
else:
    yollar = [str(p) for d in ["arsiv", "uretim", "public"] for p in Path(d).rglob("*") if p.is_file()]
kayitlar = {ad(n): n for n in yollar if n}
with open("arsiv/dosya-dizini.csv", encoding="utf-8-sig", newline="") as f:
    satirlar = list(csv.reader(f))[1:]
sonuclar = {}
for kimlik, boyut, kaynak, hedef in satirlar:
    dosya = Path(kayitlar[ad(hedef)])
    if dosya not in sonuclar:
        ozet = hashlib.sha256()
        with dosya.open("rb") as f:
            for blok in iter(lambda: f.read(1048576), b""):
                ozet.update(blok)
        sonuclar[dosya] = (ozet.hexdigest(), str(dosya.stat().st_size))
    if sonuclar[dosya] != (kimlik, boyut):
        raise ValueError("Dosya içeriği eşleşmiyor: " + str(dosya))
print(len(satirlar), "kaynak,", len(sonuclar), "fiziksel dosya doğrulandı.")
print(Counter(p.suffix.lower() for p in sonuclar))
