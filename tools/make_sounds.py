#!/usr/bin/env python3
"""Generate the three original Echo Show View timer alerts (no external assets).

Writes media/echo_timer_alert_a.wav (Bright Bells), _b.wav (Soft Marimba,
the default) and _c.wav (Glass Ping). Pure Python, no dependencies.
"""
import math
import struct
import wave
from pathlib import Path

SR = 24000


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def render(notes, length, timbre):
    n = int(round(length * SR))
    buf = [0.0] * n
    for start, midi, amp, decay in notes:
        f = hz(midi)
        s0 = int(round(start * SR))
        for i in range(min(n - s0, int(SR * 2.2))):
            x = i / SR
            attack = min(1.0, x / 0.004)
            v = 0.0
            for mul, a, d in timbre:
                v += a * math.sin(2 * math.pi * f * mul * x) * math.exp(-x / (decay * d))
            buf[s0 + i] += amp * attack * v
    peak = max(abs(v) for v in buf) or 1.0
    gain = 0.7 / peak
    for i in range(n):
        fade = min(1.0, (n - i) / (SR * 0.05))
        buf[i] *= gain * fade
    return buf


def write(path, buf):
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, v)) * 32767)) for v in buf))


BELL = [(1, 1, 1), (2.76, 0.35, 0.45), (5.4, 0.15, 0.25), (2, 0.25, 0.6)]
MARIMBA = [(1, 1, 1), (3.98, 0.3, 0.18), (9.9, 0.08, 0.08)]
GLASS = [(1, 1, 1), (2.0, 0.4, 0.7), (3.0, 0.15, 0.4)]

SOUNDS = {
    "a": ([(0, 79, 1, .45), (0.16, 84, 1, .45), (0.32, 88, 1, .6), (1.0, 79, 1, .45), (1.16, 84, 1, .45), (1.32, 88, 1, .7)], 2.2, BELL),
    "b": ([(0, 84, 1, .35), (0.13, 81, .9, .35), (0.26, 77, .9, .5), (0.7, 84, 1, .35), (0.83, 81, .9, .35), (0.96, 77, .9, .6)], 2.0, MARIMBA),
    "c": ([(0, 88, 1, .5), (0.22, 88, .8, .5), (0.5, 83, 1, .9), (1.2, 88, 1, .5), (1.42, 88, .8, .5), (1.7, 83, 1, .9)], 2.6, GLASS),
}

if __name__ == "__main__":
    out = Path(__file__).resolve().parent.parent / "media"
    out.mkdir(exist_ok=True)
    for key, (notes, length, timbre) in SOUNDS.items():
        p = out / f"echo_timer_alert_{key}.wav"
        write(p, render(notes, length, timbre))
        print("wrote", p)
