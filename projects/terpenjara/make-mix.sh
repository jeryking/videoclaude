#!/usr/bin/env bash
# Mix SuaraBM voiceover over the piano bed: music ducks under speech (sidechain), fades in/out,
# then the whole mix is normalised to about -14 LUFS with a -1.5 dBTP ceiling (social platform target).
# Usage: make-mix.sh VOICE VOICE_OFFSET_S TOTAL_S MUSIC_START_S FADE_OUT_S OUT
set -euo pipefail
VOICE=$1; OFFSET=$2; TOTAL=$3; MSTART=$4; FOUT=$5; OUT=$6
MUSIC=${MUSIC:-public/assets/terpenjara/music-emotional-piano.mp3}
BED_DB=${BED_DB:--7}
RATIO=${RATIO:-3}
THRESH=${THRESH:-0.03}
TMP=$(mktemp --suffix=.wav)
DELAY=$(python3 -c "print(int($OFFSET*1000))")
FST=$(python3 -c "print(round($TOTAL-$FOUT,3))")
ffmpeg -v error -y -i "$VOICE" -i "$MUSIC" -filter_complex "
[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=${DELAY}|${DELAY},apad=whole_dur=${TOTAL},atrim=0:${TOTAL},asplit=2[v][sc];
[1:a]atrim=${MSTART}:$(python3 -c "print($MSTART+$TOTAL)"),asetpts=PTS-STARTPTS,aresample=48000,volume=${BED_DB}dB,
 afade=t=in:d=0.4,afade=t=out:st=${FST}:d=${FOUT}[m];
[m][sc]sidechaincompress=threshold=${THRESH}:ratio=${RATIO}:attack=20:release=500:knee=4[md];
[v][md]amix=inputs=2:normalize=0:duration=first[out]" -map "[out]" -c:a pcm_s16le "$TMP"
I=$(ffmpeg -hide_banner -i "$TMP" -af ebur128=framelog=quiet -f null - 2>&1 | awk '/^ +I:/{print $2}' | tail -1)
GAIN=$(python3 -c "print(round(-14-($I),2))")
ffmpeg -v error -y -i "$TMP" -af "volume=${GAIN}dB,alimiter=limit=0.84:level=false" -c:a pcm_s16le "$OUT"
rm -f "$TMP"
echo "premix ${I} LUFS, gain ${GAIN} dB -> $OUT"
