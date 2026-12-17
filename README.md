# Orange Cat Asleep, Paw on the Jam Jar, Alarm Clock Screaming Inside

![Bounty](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3.svg)
![Rank](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/chimu1234/makefun-worst-alarm-clock/rank.svg)
![Reward](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/chimu1234/makefun-worst-alarm-clock/reward.svg)

Entry for [World's Worst Alarm Clock: Wake the Cat](https://make.fun/bounty/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3) on make.fun.

| Fact | Value |
| --- | --- |
| Prize | $2 total, 5 places: $0.73 / $0.50 / $0.35 / $0.25 / $0.17 |
| Entry fee | None (kit-verified: no `entry_fee`/`entryFeeUsd` in `competition.yaml`, no handed-over places) |
| Gate | `/output/entry.png` must be a whole PNG or JPEG, 1024x1024, at most 1 MiB (1,048,576 bytes), caption-free with no text in the picture |
| Deadline | December 20, 2026, 05:55 Beijing time |
| Image | `entry.png`, 1024x1024 PNG, 347,464 bytes |

## The idea

One witnessed physical gag, nothing else competing for the frame. The alarm
clock did not just fail to wake the orange cat — the cat woke up long enough
to trap it under a glass jam jar, pin the lid with one heavy paw, and go
back to sleep. Inside the jar the twin-bell clock is still ringing at full
panic, bells shaking, tiny hands pressed flat against the glass, mouth open
in a scream nobody can hear. The cat fills most of the square, eyes shut,
blissful, a snore bubble at its nose: the contrast between frantic effort
and total refusal reads at thumbnail size before any detail does. The clock
face carries plain tick marks only, so the picture contains no text or
numerals of any kind.

Ten concepts were drafted and scored in `candidates.md`; the jam jar trap
won, then was revised twice to enlarge the cat, make the paw on the lid the
focal point, and strip every competing prop.

## How it runs

`main.ts` (Node, no dependencies) validates `entry.png` against the gate —
PNG signature, IHDR dimensions 1024x1024, size at most 1 MiB, IEND present —
then copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback
`/output`) and verifies the readback matches. If the output directory is
read-only it reports that and still exits 0. No network, no clock, no
randomness.
