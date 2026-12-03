"""Retry the slots that hit a transient 403 with simpler queries."""
import os, sys, json, time
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("fetch_images", os.path.join(HERE, "fetch-images.py"))
f = importlib.util.module_from_spec(spec)
spec.loader.exec_module(f)

META = os.path.join(HERE, "image-sources.json")
data = json.load(open(META, encoding="utf-8"))
by = {d["slot"]: d for d in data}

RETRY = {
    "hero_strip": "rooftop terrace plants",
    "plant_bamboo": "bamboo plant in vase",
    "gallery_terrace": "roof garden plants",
    "gallery_hamper": "ceramic pot plant gift",
}

for slot, q in RETRY.items():
    if by.get(slot, {}).get("status") == "FAILED":
        print("retry", slot, "->", q)
        by[slot] = f.process(slot, q, force=True)
        print("   ", by[slot].get("status"))
        time.sleep(2)

json.dump(list(by.values()), open(META, "w", encoding="utf-8"), indent=1)
print("updated manifest; failures:", [r["slot"] for r in by.values() if r.get("status") == "FAILED"])
