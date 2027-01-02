# Local FFmpeg Video, Audio & GIF Mastering Command Kit

> **By Marvellous Adepoju — Marvel Develops** (`https://marveldevelops.com`)  
> Copy-paste FFmpeg commands for mastering short-form Reels/Shorts, YouTube exports, audio loudness, silence removal, and crisp `< 5 MB` LinkedIn GIFs — **100% local, zero watermarks, zero SaaS bills.**

---

## 1. YouTube & Social Loudness Mastering (`-14 LUFS`)

Normalize inconsistent voiceovers and music tracks to exact streaming loudness (`-14 LUFS`, `-1.0 dBTP` true peak) without clipping:

```bash
ffmpeg -i input.mp4 \
  -af "loudnorm=I=-14:TP=-1.0:LRA=11" \
  -c:v copy -c:a aac -b:a 192k \
  output-mastered.mp4
```

*Tip for cleanest results:* Run a 2-pass `loudnorm` (`print_format=json` on pass 1, feed `measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh`, `offset` into pass 2 with `linear=true`).

---

## 2. Lossless Trim & Instant Concat (Zero Re-Encoding)

Cut dead intro/outro seconds in under 1 second with **zero quality loss**:

```bash
# Trim from 00:00:03.5 to 00:00:48.0 without re-encoding
ffmpeg -ss 00:00:03.5 -to 00:00:48.0 -i input.mp4 -c copy trimmed.mp4

# Concatenate clips (list.txt contains lines: file 'clip1.mp4')
ffmpeg -f concat -safe 0 -i list.txt -c copy merged.mp4
```

---

## 3. Reframe `16:9` Horizontal → `9:16` Vertical (Reels / TikTok / Shorts)

Center-crop a 1080p landscape tutorial or AI clip into crisp `1080×1920` vertical video:

```bash
ffmpeg -i landscape.mp4 \
  -vf "crop=ih*9/16:ih,scale=1080:1920:flags=lanczos" \
  -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart \
  vertical-1080x1920.mp4
```

*(Need a custom horizontal offset instead of center? Replace `crop=ih*9/16:ih` with `crop=ih*9/16:ih:<X_OFFSET>:0`.)*

---

## 4. Automatic Silence Removal (Clean Fast Talking-Head Pacing)

Strip awkward pauses quieter than `-35 dB` lasting longer than `0.35s`:

```bash
ffmpeg -i raw-voice.wav \
  -af "silenceremove=start_periods=1:start_threshold=-35dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-35dB" \
  tight-voice.wav
```

---

## 5. Fast Web H.264 Compression (Tiny File, Sharp Playback)

Shrink heavy phone exports for fast website hero backgrounds, WhatsApp previews, or portfolio videos (`+faststart` moves metadata to the front so playback begins instantly):

```bash
# General web video with audio
ffmpeg -i heavy.mov \
  -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart \
  web-ready.mp4

# Silent looping hero background (< 2 MB target)
ffmpeg -i heavy.mp4 -an \
  -vf "scale='min(1280,iw)':-2" \
  -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
  -movflags +faststart \
  hero-loop.mp4
```

---

## 6. Two-Pass Custom-Palette GIF (`< 5 MB`, LinkedIn Photo Ready)

Standard single-pass GIF conversion produces muddy dithering and huge files. Generating an exact per-video 256-color palette first keeps colors clean and file size tight:

```bash
# Pass 1: Extract optimal 128-color palette from a 4-second clip
ffmpeg -ss 0 -t 4 -i input.mp4 \
  -vf "fps=12,scale=720:-1:flags=lanczos,palettegen=max_colors=128:stats_mode=diff" \
  -y palette.png

# Pass 2: Encode infinite-loop GIF using that palette
ffmpeg -ss 0 -t 4 -i input.mp4 -i palette.png \
  -lavfi "fps=12,scale=720:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle" \
  -loop 0 -y linkedin-ready.gif
```

Verify file size stays **under 5 MB**, then upload via LinkedIn's **Photo** button (never Video).

---

## 7. Quick Inspection & Audio Extraction

```bash
# Inspect codec, resolution, fps, bitrate & duration
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of compact input.mp4

# Strip audio track cleanly (for AI video re-scoring)
ffmpeg -i input.mp4 -an -c:v copy video-silent.mp4

# Extract clean 48 kHz WAV for editing or voice processing
ffmpeg -i input.mp4 -vn -acodec pcm_s16le -ar 48000 -ac 1 audio.wav
```
