#!/usr/bin/env bash
# Build the 15s ad voiceover from the full SuaraBM take without changing speed or pitch.
# Cut points sit inside pauses found with: ffmpeg -af silencedetect=noise=-38dB:d=0.18
# Segments (source seconds): A 0.00–1.75 "Kita dah sedar kita terluka." · B 2.20–4.85 "Tapi kenapa… masih rasa tersekat?"
# C 22.93–25.95 "Ada yang menahan kita, walaupun tiada yang mengunci." · D1 26.66–28.15 "Terpenjara Tanpa Sedar."
# D2 28.47–30.72 "Buku terbaru Da'i Izzhar Nazri." · E 31.10–33.28 "Dapatkan di tanpasedar dot com."
# Layout: 0.15s lead, gaps 0.20/0.30/0.30/0.20/0.20s, padded to exactly 15.000s.
set -euo pipefail
IN=${1:-public/assets/terpenjara/voiceover.wav}
OUT=${2:-public/assets/terpenjara/voiceover-15s.wav}
seg() { echo "[0:a]atrim=$1:$2,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=$(python3 -c "print(round($2-$1-0.03,3))"):d=0.03[$3];"; }
gap() { echo "anullsrc=r=24000:cl=mono,atrim=0:$1[$2];"; }
F="$(gap 0.15 g0)$(seg 0.00 1.75 a)$(gap 0.20 g1)$(seg 2.20 4.85 b)$(gap 0.30 g2)$(seg 22.93 25.95 c)$(gap 0.30 g3)"
F+="$(seg 26.66 28.15 d1)$(gap 0.20 g4)$(seg 28.47 30.72 d2)$(gap 0.20 g5)$(seg 31.10 33.28 e)"
F+="[g0][a][g1][b][g2][c][g3][d1][g4][d2][g5][e]concat=n=12:v=0:a=1,apad=whole_dur=15,atrim=0:15[out]"
ffmpeg -v error -y -i "$IN" -filter_complex "$F" -map "[out]" -c:a pcm_s16le -ar 24000 -ac 1 "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
