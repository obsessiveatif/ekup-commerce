"""Track the three print faces through the original Seedance shot.
Run in repo root. Requires ffmpeg, opencv-python and numpy. Output goes to a new file.
"""

import cv2 as cv, numpy as np, os, subprocess as sp, sys
from pathlib import Path

cv.setNumThreads(3)
ff = os.environ.get("FFMPEG", "ffmpeg")


# Front panels in 720-wide working coordinates, clockwise from top left.
def q(*xy):
    return np.float32(xy).reshape(4, 2)


tur = q(115, 187, 211, 187, 207, 343, 112, 343)
fil = q(288, 181, 403, 181, 404, 348, 284, 347)
esp = q(484, 179, 594, 180, 594, 321, 481, 319)
poses = {
    404: [
        q(13, 350, 151, 351, 150, 578, 7, 578),
        q(272, 332, 429, 332, 426, 565, 262, 565),
        q(541, 348, 701, 351, 705, 550, 535, 550),
    ],
    412: [
        q(57, 269, 177, 269, 174, 464, 51, 464),
        q(272, 265, 417, 265, 415, 473, 266, 473),
        q(515, 265, 655, 265, 655, 437, 511, 437),
    ],
    420: [
        q(91, 220, 197, 220, 190, 392, 84, 391),
        q(280, 217, 410, 217, 408, 396, 276, 394),
        q(499, 215, 621, 216, 623, 370, 495, 370),
    ],
    440: [tur + [0, 4], fil + [0, 4], esp + [0, 4]],
    460: [tur, fil, esp],
    480: [tur, fil, esp],
    505: [tur + [0, -1], fil + [0, -1], esp + [0, -1]],
    516: [tur + [0, -9], fil + [0, -9], esp + [0, -9]],
    519: [tur + [0, -20], fil + [0, -20], esp + [0, -20]],
    535: [
        q(134, 157, 201, 186, 156, 319, 91, 295),
        q(323, 101, 401, 99, 433, 246, 351, 249),
        q(505, 139, 588, 144, 601, 282, 521, 280),
    ],
    539: [
        q(136, 147, 223, 184, 171, 310, 88, 281),
        q(336, 80, 378, 79, 421, 211, 376, 213),
        q(533, 136, 561, 139, 574, 280, 545, 275),
    ],
    542: [q(143, 146, 233, 185, 172, 307, 88, 277), None, None],
    545: [q(149, 145, 232, 188, 174, 305, 95, 266), None, None],
    549: [
        q(156, 152, 236, 201, 179, 310, 102, 266),
        q(305, 76, 341, 52, 369, 193, 333, 211),
        q(500, 126, 553, 125, 509, 264, 453, 260),
    ],
    552: [
        q(165, 160, 239, 208, 178, 312, 109, 271),
        q(300, 84, 350, 62, 383, 194, 335, 213),
        q(499, 132, 559, 132, 516, 269, 450, 261),
    ],
    576: [
        q(157, 163, 238, 199, 204, 321, 125, 293),
        q(285, 92, 367, 60, 403, 203, 319, 226),
        q(496, 143, 585, 158, 541, 294, 442, 271),
    ],
    600: [
        q(156, 166, 238, 196, 212, 322, 131, 300),
        q(291, 82, 376, 62, 397, 202, 311, 219),
        q(490, 154, 578, 161, 553, 294, 455, 278),
    ],
    624: [
        q(163, 154, 243, 181, 219, 311, 139, 292),
        q(298, 77, 380, 61, 392, 198, 310, 207),
        q(488, 158, 575, 166, 553, 296, 464, 284),
    ],
    637: [
        q(132, 161, 212, 177, 218, 297, 138, 292),
        q(352, 68, 414, 60, 416, 170, 352, 174),
        q(522, 160, 591, 163, 559, 261, 493, 248),
    ],
    648: [
        q(123, 176, 195, 181, 216, 292, 145, 298),
        q(408, 65, 456, 59, 454, 150, 405, 151),
        q(510, 158, 561, 157, 549, 242, 490, 237),
    ],
    668: [
        q(140, 196, 210, 196, 220, 294, 152, 305),
        q(400, 73, 449, 71, 445, 157, 396, 156),
        q(490, 167, 545, 165, 544, 246, 485, 243),
    ],
    670: [
        q(140, 196, 210, 196, 220, 294, 152, 305),
        q(400, 73, 449, 71, 445, 157, 396, 156),
        q(490, 167, 545, 165, 544, 246, 485, 243),
    ],
    719: [
        q(96, 196, 180, 196, 191, 325, 108, 333),
        q(405, 53, 464, 50, 460, 156, 399, 155),
        q(520, 170, 586, 168, 584, 266, 513, 262),
    ],
}


def tracks():
    v = cv.VideoCapture("uretim/EKUP-30s-Master.mp4")
    gray = {}
    for i in range(720):
        ok, fr = v.read()
        if i >= 400:
            gray[i] = cv.cvtColor(
                cv.resize(fr, (720, 405), interpolation=cv.INTER_AREA),
                cv.COLOR_BGR2GRAY,
            )
    v.release()

    def step(area, a, b):
        mask = np.zeros((405, 720), np.uint8)
        cv.fillConvexPoly(mask, area.astype("int32"), 255)
        pts = cv.goodFeaturesToTrack(gray[a], 100, 0.004, 4, mask=mask)
        if pts is None or len(pts) < 4:
            return area
        pts2, s, e = cv.calcOpticalFlowPyrLK(
            gray[a], gray[b], pts, None, winSize=(17, 17), maxLevel=3
        )
        keep = (s.ravel() > 0) & (e.ravel() < 40)
        if sum(keep) < 4:
            return area
        mat, _ = cv.estimateAffinePartial2D(
            pts[keep], pts2[keep], ransacReprojThreshold=1.45
        )
        return cv.transform(area[None], mat)[0] if mat is not None else area

    result = {i: [None] * 3 for i in gray}
    for j in range(3):
        for start, end in zip(poses, list(poses)[1:]):
            if start == 519:
                continue
            lo, hi = poses[start][j], poses[end][j]
            if lo is None or hi is None:
                continue
            A = {start: lo}
            B = {end: hi}
            for a in range(start, end):
                A[a + 1] = step(A[a], a, a + 1)
            for b in range(end, start, -1):
                B[b - 1] = step(B[b], b, b - 1)
            for i in range(start, end + 1):
                t = (i - start) / (end - start)
                result[i][j] = (1 - t) * A[i] + t * B[i]
        for i in range(403, 399, -1):
            result[i][j] = result[i + 1][j] + [0, 14]
    return result


src = [
    q(81, 151, 302, 151, 297, 543, 72, 544),
    q(83, 172, 296, 172, 296, 553, 69, 551),
    q(76, 173, 284, 173, 280, 494, 74, 494),
]


def load():
    for k, name in enumerate(["turkish", "filter-ground", "espresso"]):
        art = cv.imread("public/assets/" + name + ".webp")
        coord = src[k] * 2.56
        rect = np.float32([[0, 0], [509, 0], [509, 799], [0, 799]])
        panel = cv.warpPerspective(
            art, cv.getPerspectiveTransform(coord, rect), (510, 800)
        )
        panel = cv.multiply(panel, (0.845, 0.899, 0.96, 0))
        y, x = np.indices((800, 510))
        alpha = np.minimum(
            np.minimum(x, 509 - x) / (33 if k == 1 else 45),
            np.minimum(y / (117 if k == 2 else 72), (799 - y) / 30),
        ).clip(0, 1)
        if k == 2:
            alpha = np.minimum(alpha, np.clip((509 - x + y * 0.38 - 89) / 40, 0, 1))
        yield np.dstack([panel, (alpha * 255).astype("uint8")]), rect


arts = list(load())


def overlay(frame, idx, quad, i, amount=1):
    w = frame.shape[1]
    dst = np.float32(quad) * (w / 720)
    x, y, dx, dy = cv.boundingRect(dst)
    x1, y1 = max(x, 0), max(y, 0)
    cut = frame[y1 : y + dy, x1 : x + dx]
    if not cut.size:
        return
    panel, rect = arts[idx]
    h, w = cut.shape[:2]
    tex = cv.warpPerspective(
        panel, cv.getPerspectiveTransform(rect, dst - np.float32([x1, y1])), (w, h)
    )
    alpha = tex[:, :, 3:] * np.float32(amount / 255)
    # Preserve low-frequency light, seam shading and a trace of motion blur from the take.
    lum = cv.cvtColor(cut, cv.COLOR_BGR2GRAY)
    if idx > 0 and i >= 532 and i <= 566:
        support = cv.dilate(lum, np.ones((max(3, w // 10), max(3, w // 10)), np.uint8))
        alpha *= np.clip((support.astype("float32") - 28) / 28, 0, 1)[:, :, None]
    blur = cv.resize(
        cv.resize(lum, (7, 10), interpolation=cv.INTER_AREA),
        (w, h),
        interpolation=cv.INTER_CUBIC,
    )
    tex = cv.GaussianBlur(tex, (5, 5), 0.86 if frame.shape[1] > 1000 else 0.46)
    tint = np.clip(
        (blur.astype("float32") - np.median(blur)) * 0.00072 + 1, 0.89, 1.09
    )[:, :, None]
    cut[:] = np.clip(cut * (1 - alpha) + tex[:, :, :3] * tint * alpha, 0, 255)


motion = tracks()


def apply(frame, i):
    for j, quad in enumerate(motion[i]):
        if quad is None:
            continue
        amount = 1
        if i > 530 and i < 537:
            amount = (i - 533) / 4
        if j and 537 <= i <= 550:
            amount = min(1, abs(i - 544) / 6)
        overlay(frame, j, quad, i, amount)


# Rack focus from the falling products to the approved shot. Keep the last
# frames identical to the anchor used by the interactive storefront.
def lens(frame, n, anchor):
    if n < 662:
        return frame
    if n >= 697:
        return anchor
    t = (n - 662) / 35
    a = np.clip((t - 0.30) / 0.34, 0, 1)
    a = a * a * (3 - 2 * a)
    defocus = np.sin(np.pi * t) ** 3
    h, w = frame.shape[:2]

    def soften(image):
        radius = 1 + defocus * 26
        if radius < 1.03:
            return image
        down = cv.resize(
            image, (int(w / radius), int(h / radius)), interpolation=cv.INTER_AREA
        )
        return cv.resize(
            cv.GaussianBlur(down, (7, 7), 1.5), (w, h), interpolation=cv.INTER_CUBIC
        )

    result = cv.addWeighted(soften(frame), 1 - a, soften(anchor), a, 0)
    # Moving diagonal spill from the warm window at camera right.
    yy, xx = np.mgrid[0:90, 0:160]
    amount = np.exp(-(((xx + yy * 0.64 - (-24 + 260 * t)) / 60) ** 2)) * defocus
    glow = np.uint8(amount[:, :, None] * [34, 95, 142])
    return cv.add(result, cv.resize(glow, (w, h), interpolation=cv.INTER_CUBIC))


if "--preview" in sys.argv:
    preview = Path("dist-checks")
    preview.mkdir(exist_ok=True)
    v = cv.VideoCapture("uretim/EKUP-30s-Master.mp4")
    for i in range(720):
        ok, f = v.read()
        if i >= 400:
            apply(f, i)
        if i in (411, 427, 460, 510, 537, 560, 580, 625, 640, 650, 667, 688, 719):
            cv.imwrite(str(preview / ("check-%d.jpg" % i)), f)
else:
    source = sys.argv[1]
    out = sys.argv[2]
    w = 3840
    h = 2160
    anchor = cv.resize(
        cv.imread("public/assets/film/amber.png"),
        (w, h),
        interpolation=cv.INTER_LANCZOS4,
    )
    r = sp.Popen(
        [ff, "-v", "error", "-i", source, "-f", "rawvideo", "-pix_fmt", "bgr24", "-"],
        stdout=sp.PIPE,
    )
    o = sp.Popen(
        [
            ff,
            "-nostdin",
            "-v",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "bgr24",
            "-s",
            "3840x2160",
            "-r",
            "24",
            "-i",
            "-",
            "-an",
            "-c:v",
            "libx264",
            "-crf",
            "15",
            "-preset",
            "veryfast",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            "-n",
            out,
        ],
        stdin=sp.PIPE,
    )
    for i in range(720):
        f = np.frombuffer(r.stdout.read(w * h * 3), dtype=np.uint8).reshape(h, w, 3)
        if i >= 400:
            f = f.copy()
            apply(f, i)
        o.stdin.write(lens(f, i, anchor).data)
        if i % 96 == 0:
            print(i, flush=True)
    o.stdin.close()
    assert o.wait() == 0 and r.wait() == 0
