"""Pick the top relevance-ordered Pexels result for a few semantic slots.

Pexels orders search results by relevance; heuristic colour scoring can pick a
generic green photo that appears in several searches. For slots where the
*subject* matters (a gardener working, vegetable beds), relevance beats colour.
Avoids reusing a photo ID already assigned to another slot.
"""
import os, json, time, importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("fetch_images", os.path.join(HERE, "fetch-images.py"))
f = importlib.util.module_from_spec(spec)
spec.loader.exec_module(f)

META = os.path.join(HERE, "image-sources.json")
OUT = os.path.join(os.path.dirname(HERE), "public", "images")

TARGETS = [
    ("service_mali", "gardener watering plants hands garden"),
    ("service_kitchen", "vegetable garden raised beds growing"),
]


def main():
    data = json.load(open(META, encoding="utf-8"))
    by = {d["slot"]: d for d in data}
    used = {
        d.get("pexels_id")
        for d in data
        if d.get("pexels_id") and d["slot"] not in {t[0] for t in TARGETS}
    }
    for slot, query in TARGETS:
        ids = f.photo_ids(query)
        print(slot, "ids", len(ids))
        for pid in ids[:12]:
            if pid in used:
                continue
            try:
                got = f.download(pid, width=1400)
            except Exception as e:
                print("  dl err", e)
                continue
            if not got:
                continue
            im, url = got
            im.thumbnail((1400, 1400))
            im.save(os.path.join(OUT, slot + ".jpg"), "JPEG", quality=84, optimize=True)
            by[slot] = {
                "slot": slot, "status": "downloaded", "file": slot + ".jpg",
                "pexels_id": pid, "source_url": url,
                "pexels_page": f"https://www.pexels.com/photo/{pid}/",
                "w": im.width, "h": im.height,
            }
            used.add(pid)
            print("  ->", pid, im.size)
            break
        time.sleep(1.5)
    json.dump(list(by.values()), open(META, "w", encoding="utf-8"), indent=1)
    print("done")


if __name__ == "__main__":
    main()
