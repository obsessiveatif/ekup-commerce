# EKÜP · Daldan fincana / From branch to cup

30 s · 24 fps · 720 frames · 16×9 · Silent

## Kurgu ve kaynaklar

Venice üzerinden üretilen iki Seedance 2.5 R2V kaynağı kullanıldı. İlk filmin açılışı ve paketlerin inişi korundu. 12,50 ile 23,25 saniye arasındaki bölüm, öğütme, dolum ve kapanışı yeniden işleyen 11 saniyelik ikinci üretimden kurgulandı. v2’de ambalaj baskılarını gerçek ürün yüzleriyle hizaladık. Finalde alan derinliği ve ışıkla 29. kareye geçiyoruz. Fincan ve üç ürün birlikte kadraja oturuyor. Hareketli ve eğik yüzlerde küçük yazıların keskinliği değişebilir.

İki üretim de 480p taslak. Kurgu 960×540. UHD dışa aktarımı Real-ESRGAN general x4v3 ile yerelde büyütüldü. Ambalajın küçük harflerinde üretim kaynaklı sapmalar olabilir. Baskı veya satış bilgisi için ürünün özgün ambalaj dosyalarını kullanın.

## Edit and assets

Both sources are Seedance 2.5 drafts. The replacement middle runs from 12.50 to 23.25 seconds in the edit. The 3840×2160 delivery is upscaled from the 960×540 master using Real-ESRGAN general x4v3. Keep the original pack images for interactive product detail and print checks.

| File or folder | Contents |
| --- | --- |
| `production/Seedance-2.5-Base.mp4` | Original generation |
| `production/Seedance-2.5-Insert.mp4` | New middle generation |
| `production/EKUP-30s-Master.mp4` | Edited master before enhancement |
| `production/EKUP-Seedance-2.5-Final-UHD.mp4` | v1 upscaled render before print work |
| `production/EKUP-Seedance-2.5-Print-UHD.mp4` | **v2 delivery** with tracked package fronts and shot 29 |
| `production/frames/` | 29 storyboard PNGs in upload order |
| `production/insert/` | 10 replacement shot references |
| `public/assets/film/` | Browser encodes, five resting images and the clean cup background |
| `docs/film/` | Earlier concepts 01–05, master prompt 06, transitions 07, early storyboard 08, insert brief 09 and final edit direction 10 |

## Metin yerleşimi · Reading positions

| Gesture | Frame | Time | Text |
| --- | --- | --- | --- |
| Opening | 0 | 0.000 | Origin |
| 1 | 113 | 4.708 | Selection |
| 2 | 212 | 8.833 | Roast |
| 3 | 380 | 15.833 | Grind |
| 4 | 719 | 29.958 | Final cup |

The [v8 copy](copy-v8.md) appears in HTML only. The original filling scene has no caption or extra scroll stop. Use the chapter buttons to skip. Reduced motion uses the stills directly. To change timing, update `src/scripts/film-copy.js`, the matching WebPs, the end plate, the mobile crop track and the tests.


## V2 · Video to live controls

The hero holds a still on each beat. Playback eases down to half speed, the matching still blends in and the web type arrives line by line. The four gestures include the time needed for easing and any time the reader spends between chapters. The exported silent master runs exactly 30 seconds.

For the final transition, the compositor tracks the front faces at working resolution, applies the original artwork at output resolution and eases into the approved photo through a warm change of focus. Frames 697–719 match the clean, caption-free end composition. The storefront moves from that composition into three separate controls. The shot is in `public/assets/film/amber.png`. A separate retouched background in `table.png` removes the products while retaining the cup. Its masked foreground sits in front of the rear packages. The geometry, timing and drag behaviour are in `src/scripts/orbit.js`. The dynamics after the film are web interactions and are absent from the MP4.

The renderer requires Python, OpenCV, NumPy and FFmpeg. Run from the project root with the LFS files downloaded. Give the output a fresh path. Both the edited 30s master for tracking and the v1 UHD input must be present.

```sh
python3 production/finish-video.py production/EKUP-Seedance-2.5-Final-UHD.mp4 /tmp/ekup-new-uhd.mp4
for size in 1080 720; do
  ffmpeg -i /tmp/ekup-new-uhd.mp4 -vf "scale=-2:${size}:flags=lanczos" -c:v libx264 -preset fast -crf 16 -g 24 -pix_fmt yuv420p -movflags +faststart "/tmp/ekup-${size}.mp4"
done
```
