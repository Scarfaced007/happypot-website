"""Choose better photos for specific slots by scoring Pexels search candidates.

Score prefers: wide landscape images for hero/strip/gallery slots, a healthy
amount of foliage, no blown-out white studio backgrounds, and decent size.
Used after a visual QA pass flagged weak first results.
"""
import os, sys, io, json, time, colorsys, importlib.util
import requests
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("fetch_images", os.path.join(HERE, "fetch-images.py"))
f = importlib.util.module_from_spec(spec)
spec.loader.exec_module(f)

META = os.path.join(HERE, "image-sources.json")
OUT = os.path.join(os.path.dirname(HERE), "public", "images")
H = f.H

# slot -> (query, prefer wide)
TARGETS = [
    ("hero",              "green garden pathway landscape wide", True),
    ("hero_strip",        "terrace garden potted plants wide", True),
    ("gallery_balcony",   "balcony garden plants pots", False),
    ("gallery_hamper",    "plant gift box ceramic pot", False),
    ("blog_summer",       "sunny garden plants summer", True),
    ("service_mali",      "gardener watering plants hands garden", False),
    ("service_kitchen",   "vegetable garden raised beds growing", False),
]


def stats(im):
    t = im.copy()
    t.thumbnail((90, 90))
    px = list(t.getdata())
    n = len(px)
    green = blown = 0
    for r, g, b in px:
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if 0.18 <= h <= 0.45 and s > 0.15:
            green += 1
        if v > 0.9:
            blown += 1
    return green / n, blown / n


def score(im, wide):
    w, h = im.size
    g, b = stats(im)
    s = 0.0
    s += min(g * 2.0, 1.2)                 # foliage presence
    s -= max(0, b - 0.12) * 2.5           # penalise white studio / overexposure
    if wide:
        s += 0.8 if w > h * 1.25 else (-0.6 if h > w * 1.2 else 0)
    else:
        s += 0.3 if w >= h * 0.85 else 0
    s += 0.2 if min(w, h) >= 700 else 0
    return s, g, b


def main():
    only = None
    if "--only" in sys.argv:
        only = set(sys.argv[sys.argv.index("--only") + 1].split(","))
    data = json.load(open(META, encoding="utf-8"))
    by = {d["slot"]: d for d in data}
    for slot, query, wide in TARGETS:
        if only and slot not in only:
            continue
        ids = f.photo_ids(query)
        print(f"\n{slot}: q={query!r} ids={len(ids)}")
        best = None
        for pid in ids[:10]:
            try:
                got = f.download(pid, width=1400)
            except Exception as e:
                continue
            if not got:
                continue
            im, url = got
            sc, g, b = score(im, wide)
            print(f"   {pid:9s} {im.size} green={g:.2f} blown={b:.2f} score={sc:.2f}")
            if best is None or sc > best[0]:
                best = (sc, pid, im, url)
            time.sleep(0.3)
        if not best:
            print("   no candidate, keeping existing")
            continue
        sc, pid, im, url = best
        im.thumbnail((1400, 1400))
        im.save(os.path.join(OUT, slot + ".jpg"), "JPEG", quality=84, optimize=True)
        by[slot] = {
            "slot": slot, "status": "downloaded", "file": slot + ".jpg",
            "pexels_id": pid, "source_url": url,
            "pexels_page": f"https://www.pexels.com/photo/{pid}/",
            "w": im.width, "h": im.height,
        }
        print(f"   -> chose {pid} score={sc:.2f}")
        time.sleep(1.0)
    json.dump(list(by.values()), open(META, "w", encoding="utf-8"), indent=1)
    print("\nmanifest updated")


if __name__ == "__main__":
    main()
