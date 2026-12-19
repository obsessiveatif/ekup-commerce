"""Kaynak kodunu, LFS dosyalarını ve üretilen siteyi taşınabilir bir ZIP dosyasında doğrula."""
from pathlib import Path
import hashlib
import subprocess
import sys
import zipfile

hedef = Path(sys.argv[1] if len(sys.argv) > 1 else "EKUP-Commerce-v3.zip")
gecici = hedef.with_suffix(".part")
takip = [Path(n) for n in subprocess.check_output(["git","ls-files","-z"]).decode().split("\0") if n]
yayin = [f for f in Path("dist").rglob("*") if f.is_file() and f.name != ".DS_Store"]
if not yayin or not Path("dist/_headers").exists():
    raise RuntimeError("Önce npm run build çalıştırın.")
with zipfile.ZipFile(gecici,"w") as arsiv:
    for dosya in takip+yayin:
        assert not dosya.is_symlink()
        assert not (set(dosya.parts) & {".netlify",".git","node_modules"})
        assert not dosya.name.startswith(".env") or dosya.name==".env.example"
        with dosya.open("rb") as girdi:
            assert not girdi.read(64).startswith(b"version https://git-lfs"), dosya
        tur = zipfile.ZIP_STORED if dosya.suffix.lower() in {".png",".mp4",".webp",".jpg",".woff2",".zip",".pptx",".pdf"} else zipfile.ZIP_DEFLATED
        arsiv.write(dosya, "EKUP-Commerce/"+dosya.as_posix(), tur)
with zipfile.ZipFile(gecici) as arsiv:
    assert arsiv.testzip() is None
    for ad in ["README.md","raporlar/TESLIM.md","dist/index.html","dist/_headers","src/components/cart/Canta.astro","uretim/EKUP-Seedance-2.5-Print-UHD.mp4","netlify/functions/checkout.mjs","arsiv/dosya-dizini.csv","src/scripts/video-story.js","package-lock.json",".env.example"]:
        assert arsiv.getinfo("EKUP-Commerce/"+ad).file_size > 0
gecici.replace(hedef)
ozet=hashlib.sha256()
with hedef.open("rb") as girdi:
    for parca in iter(lambda:girdi.read(1048576),b""):
        ozet.update(parca)
hedef.with_suffix(".zip.sha256").write_text(ozet.hexdigest()+"  "+hedef.name+"\n")
print(len(takip), "depo dosyası ve", len(yayin), "yayın dosyası doğrulandı.",hedef, hedef.stat().st_size, "bayt.")
