"""Fetch real stock photography for the Happypot site.

Source: Pexels search pages (free-to-use licence, no attribution required).
Scrapes the photo IDs embedded in each search result page, downloads the
optimised JPEGs, and writes:

  public/images/<slot>.jpg         the chosen photo per site slot
  src/data/images.ts               typed slot -> image + credit map

Run:  python scripts/fetch-images.py
Re-run is safe: existing files are kept unless --force is passed.
"""
import os, re, sys, html, json, time, io
import requests
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
META = os.path.join(ROOT, "scripts", "image-sources.json")
os.makedirs(OUT, exist_ok=True)

H = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9",
}

# slot -> Pexels search query (in relevance order, first usable photo wins)
SLOTS = [
    ("hero",                 "lush green garden landscape design"),
    ("hero_strip",           "green terrace garden plants sunlight"),
    ("plant_snake",          "snake plant sansevieria pot"),
    ("plant_jade",           "jade plant crassula pot"),
    ("plant_spider",         "spider plant chlorophytum hanging pot"),
    ("plant_bamboo",         "lucky bamboo plant vase water"),
    ("plant_money",          "pothos money plant indoor pot"),
    ("plant_syngonium",      "syngonium arrowhead plant pot"),
    ("plant_dracaena",       "dracaena marginata houseplant pot"),
    ("plant_rubber",         "ficus elastica rubber plant pot"),
    ("plant_aglaonema",      "aglaonema chinese evergreen plant"),
    ("plant_fern",           "boston fern pot nephrolepis"),
    ("plant_croton",         "croton plant codiaeum colorful leaves"),
    ("plant_statement",      "fiddle leaf fig plant interior room"),
    ("service_landscape",    "landscaped garden design backyard"),
    ("service_mali",         "gardener hands planting watering plants"),
    ("service_rental",       "office interior green potted plants"),
    ("service_kitchen",      "rooftop vegetable garden raised beds"),
    ("gallery_terrace",      "terrace garden rooftop greenery"),
    ("gallery_balcony",      "balcony plants green wall"),
    ("gallery_office",       "office plants interior design"),
    ("gallery_hamper",       "plant gift ceramic pot arrangement"),
    ("gallery_beds",         "kitchen garden vegetable beds"),
    ("gallery_event",        "event flower greenery decoration"),
    ("blog_summer",          "sunlight summer garden plants"),
    ("blog_monsoon",         "monsoon rain garden green leaves"),
    ("blog_water",           "watering can watering houseplant"),
    ("contact",              "green plants bright interior window"),
]


def photo_ids(query, tries=4):
    url = "https://www.pexels.com/search/" + requests.utils.quote(query) + "/"
    for attempt in range(tries):
        try:
            r = requests.get(url, headers=H, timeout=30)
            if r.status_code == 200:
                t = html.unescape(r.text)
                ids = []
                for m in re.finditer(r"images\.pexels\.com/photos/(\d+)/", t):
                    if m.group(1) not in ids:
                        ids.append(m.group(1))
                if ids:
                    return ids
        except Exception as e:
            print("  search err", type(e).__name__, str(e)[:80])
        time.sleep(2 + attempt * 2)
    return []


def download(pid, width=1200):
    url = (
        f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg"
        f"?auto=compress&cs=tinysrgb&w={width}"
    )
    r = requests.get(url, headers=H, timeout=45)
    if r.status_code != 200:
        return None
    im = Image.open(io.BytesIO(r.content)).convert("RGB")
    if im.width < 500 or im.height < 350:
        return None
    return im, url


def process(slot, query, force=False):
    dest = os.path.join(OUT, slot + ".jpg")
    if os.path.exists(dest) and not force:
        return {"slot": slot, "status": "kept", "file": slot + ".jpg"}
    ids = photo_ids(query)
    print(f"{slot:22s} q={query[:38]:38s} ids={len(ids)}")
    for pid in ids[:6]:
        try:
            got = download(pid)
        except Exception as e:
            print("   dl err", type(e).__name__, str(e)[:70])
            continue
        if not got:
            continue
        im, url = got
        im.thumbnail((1400, 1400))
        im.save(dest, "JPEG", quality=84, optimize=True)
        return {
            "slot": slot, "status": "downloaded", "file": slot + ".jpg",
            "pexels_id": pid, "source_url": url,
            "pexels_page": f"https://www.pexels.com/photo/{pid}/",
            "w": im.width, "h": im.height,
        }
        time.sleep(0.4)
    return {"slot": slot, "status": "FAILED", "query": query}


def main():
    force = "--force" in sys.argv
    results = []
    for slot, query in SLOTS:
        results.append(process(slot, query, force))
        time.sleep(1.2)  # be gentle with the source
    with open(META, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=1)
    ok = [r for r in results if r["status"] in ("downloaded", "kept")]
    print(f"\n{len(ok)}/{len(SLOTS)} slots have images -> {OUT}")
    for r in results:
        if r["status"] == "FAILED":
            print("  FAILED:", r["slot"], r["query"])


if __name__ == "__main__":
    main()
