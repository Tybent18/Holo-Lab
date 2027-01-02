"""Run with PYTHONPATH pointing to distributed-drone-hive at 3742747."""
import csv
from pathlib import Path
from random import Random

from drone_hive.colony_web import ColonyWeb
from studies.egg_v1.run import OUT

with (OUT / "placement.csv").open() as source, Path(__file__).with_name(
    "routes.csv"
).open("w", newline="") as dest:
    writer = csv.writer(dest, lineterminator="\n")
    writer.writerow(["seed", "position", "radio", "before", "after"])
    for row in csv.DictReader(source):
        if row["fault"] != "junction":
            continue
        seed, fraction = int(row["seed"]), float(row["fraction"])
        web = ColonyWeb(seed=seed, colonies=1, radio_range=Random(seed + 200000).uniform(65, 110),
                        layout_jitter=9, egg_radio=bool(int(row["radio"])), assistance_radio=False)
        web.launch()
        for egg in web.eggs.values():
            start, end = web.nests[egg.left], web.nests[egg.right]
            egg.x = start.x + fraction * (end.x - start.x)
            egg.y = start.y + fraction * (end.y - start.y)
        web.step(5)
        before = int(web.connected("A:N1", "A:N3"))
        web.inject_failure(["A:N2"], "hardware")
        web.step(20)
        after = int(web.connected("A:N1", "A:N3"))
        assert after == int(row["connected"])
        writer.writerow([seed, fraction, row["radio"], before, after])
