import wave, struct, math, random

sr = 44100
dur = 30.0
n_samples = int(sr * dur)
out_path = r"c:\Users\itinn\Desktop\genesis-v3\blender\renders\akihabara_street_audio.wav"

random.seed(42)
# Simple low-pass state for realistic warm city rumble & soft rain hiss
lp1 = 0.0
lp2 = 0.0

with wave.open(out_path, 'w') as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    buf = bytearray()
    for i in range(n_samples):
        t = i / sr
        # 1. City ambient low hum (traffic / AC units)
        hum = 0.09 * math.sin(2 * math.pi * 62.0 * t) + 0.05 * math.sin(2 * math.pi * 118.0 * t)
        # 2. Filtered pink-ish street noise + rain swelling at t >= 15s
        wn = random.uniform(-1.0, 1.0)
        lp1 = 0.94 * lp1 + 0.06 * wn
        lp2 = 0.65 * lp2 + 0.35 * wn
        rain_env = 0.15 if t < 14.5 else min(1.0, 0.15 + (t - 14.5) * 0.55)
        street_bed = 0.24 * lp1 + 0.16 * rain_env * lp2

        # 3. Distant train rumble passing overhead around t=7..12s and t=21..25s
        train = 0.0
        for tc in (9.5, 23.0):
            dt = abs(t - tc)
            if dt < 3.0:
                env = math.exp(-0.5 * (dt / 1.1) ** 2)
                train += 0.22 * env * (math.sin(2 * math.pi * 46.0 * t) + 0.6 * lp1)

        # 4. Subtle Japanese pedestrian crosswalk chime ("Toryanse"-style two-tone) around t=2..5s & t=25..28s
        chime = 0.0
        for ct in (2.5, 3.8, 25.5, 26.8):
            dt = t - ct
            if 0.0 <= dt < 0.7:
                freq = 880.0 if int(ct) % 2 == 0 else 740.0
                chime += 0.07 * math.exp(-dt * 4.5) * math.sin(2 * math.pi * freq * dt)

        # Stereo slight variation + fade in/out
        fade = min(1.0, t / 0.8, (dur - t) / 1.0)
        val_l = max(-0.95, min(0.95, fade * (hum + street_bed + train + chime)))
        val_r = max(-0.95, min(0.95, fade * (hum + street_bed * 0.96 + train + chime * 0.92)))
        buf.extend(struct.pack('<hh', int(val_l * 32767), int(val_r * 32767)))

    wf.writeframes(buf)

print("Generated", out_path)
