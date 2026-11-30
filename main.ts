// Funniest Robot Vacuum Dating Bio: one line, at most 160 characters, the
// dating-app bio a robot vacuum cleaner would post about itself.
//
// The default here is "I suck (literally)" or "looking for someone to pick
// up" — the first joke every vacuum bio reaches for. This moves away from
// it entirely: no sucking joke at all. Instead the vacuum sells itself as
// the devoted partner who memorises your floor plan and cleans your messes,
// then undercuts the pitch with its own nature — stuck under the couch at
// 2 a.m. with the sock it ate — and closes on the dock, the one thing it
// brings to the relationship. Flirty, self-deprecating, and built from this
// machine's own life of crumbs, dust bunnies, battery docks and eaten socks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I'll memorize your floor plan, clean up your messes, and still get stuck under the couch at 2 a.m. with the sock I ate. I come with my own dock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
