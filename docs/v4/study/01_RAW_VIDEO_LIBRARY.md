# Raw app recordings (recorded early, in parallel, 2026-12-06)
- A recorder agent is capturing the real Awekn app on a simulator now. Raw and trimmed clips land in ~/awekn-website/docs/v4/raw-video/ (not committed), with an index in raw-video/INDEX.md.
- The video lane must USE these first: pick, trim, encode to public/v4/video/, and record only what is missing from the PLAN shot list.
- Do not re-record what exists.

## Library delivered (lead note)
- 24 loops are ready in raw-video/loops/ (mp4, WebM and a poster each, all under 1.5 MB). See raw-video/INDEX.md.
- The live-workout hero (Bench Press: ticks, rest timer, gold record) and 6 Zeno clips are the two hero sets. Use them first.
- Known fixes for the video lane:
  1. The Home clip greets "Still up, Ravi" while the clock reads 9:41. Re-record Home with the simulator clock set to morning, or do not use that clip.
  2. The plans clip ends at the "Create this split" tap. Re-record the result if possible (catalog downloaded, not offline test mode), else end on the tap.
  3. The GPS map shows the Apple Maps logo, which is fine (map attribution must stay). Never show the "Connect Apple Health" card.

## loops-v2 (2026-12-06, after the 5-judge panel): USE THESE, they supersede loops/
- See raw-video/INDEX-v2.md.
- Zeno loops start on the reply. There are 9 marquee reply cards in loops-v2/zeno-cards/.
- The run clips use a real London route, and V18 replay has its own clip.
- New clips: V23 import, V05 session report, V01 ticks with the gold record, the morning Home, and V14 plans through to the result.
- Suggested CSS crop of the bottom 230 px for V05, V14 and V23.
