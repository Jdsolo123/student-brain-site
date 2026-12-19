#!/usr/bin/env bash
# Placeholder flight for the student-brain worldflight.
#
# Every file this writes is a stand-in for a real Flow/Veo leg. The page points
# at these exact paths, so a real clip drops in by being encoded to the same
# name (mapping table: BUILD-NOTES.md and the comment at the top of index.html).
#
#   bash assets/placeholder/make.sh [tmpdir]
#
# Rerun it any time a still lands in assets/src: every room leg uses its still
# when the file exists and falls back to a flat colour field when it does not.
#
#   leg 0  2:00 AM dorm    S0-dorm-2am-A.jpg      slow push
#   leg 1  sunrise         S0 -> S1-dorm-730-A    push into the phone glow, dissolve to S1, pull out
#   leg 2  7:30 AM dorm    S1-dorm-730-A.jpg      keeps pulling out (leg 1 ends on leg 2's first window)
#   leg 3  9:00 lecture    S2a-lecture-people-A   16 s push + pan right (stands in for two chained clips)
#   leg 4  11:00 coffee    S3-coffee-A            mobile: S3-coffee-A-portrait when present
#   leg 5  1:00 PM library S4-library-A
#   leg 6  3:00 PM fair    S5-careerfair-A
#   leg 7  5:00 PM gym     S6-gym-A               college weight gym, plyo box stays in frame
#   leg 8  7:30 PM dinner  S7-bar-A               college bar, friends at the table, pale table patch in frame
#   leg 9  night rooftop   S8-rooftop-A -> S8n-rooftop-night-A, dissolving dusk to night in place
#
# SEAM LAW. Last frame of leg N = first frame of leg N+1, always:
#   - legs 0 -> 1 -> 2 share stills, so the camera simply ends where the next starts;
#   - every room join (2->3 ... 8->9) is a dissolve in the LAST seconds of the
#     outgoing leg into a held copy of the incoming leg's first frame, pulled
#     from the ENCODED incoming clip (so legs are encoded 9 down to 0). The leg
#     then holds that frame for HOLD seconds, which the engine's crossfade
#     covers. Doing the join at the END of the outgoing leg keeps every poster
#     (first frame) inside its own room, which is what reduced motion shows.
#
# Mobile (-m) clips are cut PORTRAIT: a full-height 9:16 strip of the still
# centred at SX, then the camera moves inside it. Posters come from the ENCODED
# clips: pNN.webp from the desktop mp4, pNN-m.webp from the mobile mp4.
#
# CAMERA NUMBERS ARE SHARED WITH site.js. The lecture slide, the lecture Duet
# and every character standing on a table or floor are pinned to the STILL, and
# site.js maps still coordinates to the screen through the exact camera that
# rendered the clip. So this script REWRITES the CAM block in site.js (between
# the CAM:BEGIN / CAM:END markers) on every run: change a camera here, rerun,
# and the page follows. Never hand-edit that block. A leg that fell back to a
# colour field gets no CAM entry, and its characters go back to their CSS spot.
#   window centre (cx, cy) and zoom z, all relative to the FULL still; zoom is
#   interpolated exponentially, centre linearly, over the whole clip.
#   desktop window = (1/z) x (1/z) of the still (16:9 stills)
#   mobile  window = (strip/z) x (1/z), strip = 9:16 width as a fraction of the still
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
BUILD="$(cd "$HERE/../.." && pwd)"
SRC="$BUILD/assets/src"
SITEJS="$BUILD/site.js"
ENC="${SCROLLCRAFT_SKILL:-$HOME/.claude/skills/scroll-craft}/scripts/encode.sh"
TMP="${1:-$(mktemp -d)}"
mkdir -p "$TMP"
TMP="$(cd "$TMP" && pwd)"   # POSIX form: awk below cannot read a C:\ path
FPS=24
JOIN=1.5     # room-join dissolve, seconds
HOLD=0.4     # then hold the incoming leg's first frame
DSIZE=1920x1080
MSIZE=1080x1920

S0="$SRC/S0-dorm-2am-A.jpg"
S1="$SRC/S1-dorm-730-A.jpg"
S2="$SRC/S2a-lecture-people-A.jpg"
S3="$SRC/S3-coffee-A.jpg"
S3P="$SRC/S3-coffee-A-portrait.jpg"
S4="$SRC/S4-library-A.jpg"
S5="$SRC/S5-careerfair-A.jpg"
S6="$SRC/S6-gym-A.jpg"
S7="$SRC/S7-bar-A.jpg"
S8="$SRC/S8-rooftop-A.jpg"
S8N="$SRC/S8n-rooftop-night-A.jpg"

declare -A CAMD CAMM DUR TAIL USED
log() { echo "[make] $*"; }
hex() { printf '%d %d %d' "0x${1:0:2}" "0x${1:2:2}" "0x${1:4:2}"; }
# 9:16 strip width as a fraction of the still's width
strip_of() {
  local wh; wh=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$1")
  awk -v wh="$wh" 'BEGIN{split(wh,a,","); printf "%.8f", (9/16)*a[2]/a[1]}'
}

# cam <out> <still> <seconds> <z0> <z1> <cx0> <cx1> <cy0> <cy1> <desktop|SX>
#   desktop: 1920x1080 window over the whole still
#   SX (a number): portrait 1080x1920; the still is first cropped to the
#   full-height 9:16 strip centred at SX, and cx is converted into that strip.
cam() {
  local out="$1" img="$2" d="$3" z0="$4" z1="$5" cx0="$6" cx1="$7" cy0="$8" cy1="$9" mode="${10}"
  local n pre="" size="$DSIZE" cxa cxb st h
  if [ "$mode" = desktop ]; then
    cxa="$cx0"; cxb="$cx1"
  else
    st=$(strip_of "$img")
    h=$(awk "BEGIN{printf \"%.8f\", $mode - $st/2}")
    pre="crop=iw*$st:ih:iw*$h:0,"
    size="$MSIZE"
    cxa="(($cx0)-($h))/$st"
    cxb="(($cx1)-($h))/$st"
  fi
  n=$(awk "BEGIN{printf \"%d\", $d*$FPS + 0.5}")
  local T="(on/$((n - 1)))"
  local Z="$z0*pow($z1/$z0,$T)"
  local X="(($cxa)+(($cxb)-($cxa))*$T-0.5/zoom)*iw"
  local Y="(($cy0)+(($cy1)-($cy0))*$T-0.5/zoom)*ih"
  ffmpeg -y -v error -i "$img" \
    -vf "${pre}scale=iw*2:ih*2:flags=lanczos,zoompan=z='$Z':x='$X':y='$Y':d=$n:s=$size:fps=$FPS,format=yuv420p" \
    -frames:v "$n" -c:v libx264 -crf 14 -preset veryfast "$out"
}

# leg_cam <leg> <desktop|mobile> <still> <sec> <z0> <z1> <cx0> <cx1> <cy0> <cy1> [SX]
#   renders the body and records the camera for site.js
leg_cam() {
  local n="$1" v="$2" img="$3" d="$4" sx="${11:-}" st=1 name out
  name="$(basename "$img" .jpg)"
  if [ "$v" = desktop ]; then
    out="$TMP/leg$n-src.mp4"; cam "$out" "$img" "$d" "$5" "$6" "$7" "$8" "$9" "${10}" desktop
  else
    out="$TMP/leg$n-m-src.mp4"; cam "$out" "$img" "$d" "$5" "$6" "$7" "$8" "$9" "${10}" "$sx"
    st=$(strip_of "$img")
  fi
  local j="{ still: '$name', strip: $st, z: [$5, $6], cx: [$7, $8], cy: [$9, ${10}] }"
  if [ "$v" = desktop ]; then CAMD[$n]="$j"; else CAMM[$n]="$j"; fi
  DUR[$n]="$d"
  USED[$n.$v]="$name"
}

# solid <leg> <desktop|mobile> <sec> <hexA> <hexB>: flat colour drifting A -> B
# (no text, no gradient), so the scrub stays visible while the still is missing.
solid() {
  local n="$1" v="$2" d="$3" r g b ar ag ab br bg bb out size cs
  read -r ar ag ab <<<"$(hex "$4")"; read -r br bg bb <<<"$(hex "$5")"
  ch() { echo "$1+($2-$1)*min(T/$d,1)"; }
  r="$(ch $ar $br)"; g="$(ch $ag $bg)"; b="$(ch $ab $bb)"
  if [ "$v" = desktop ]; then out="$TMP/leg$n-src.mp4"; size="$DSIZE"; cs=64x36
  else out="$TMP/leg$n-m-src.mp4"; size="$MSIZE"; cs=36x64; fi
  ffmpeg -y -v error -f lavfi -i "color=c=black:s=$cs:r=$FPS:d=$d" \
    -vf "format=gbrp,geq=r='$r':g='$g':b='$b',scale=${size/x/:}:flags=neighbor,format=yuv420p" \
    -c:v libx264 -crf 12 -preset veryfast "$out"
  DUR[$n]="$d"
  USED[$n.$v]="colour field #$4 -> #$5"
}

# xf <out> <a> <b> <offset> <duration>: dissolve clip a into clip b
xf() { ffmpeg -y -v error -i "$2" -i "$3" -filter_complex "[0][1]xfade=transition=fade:duration=$5:offset=$4,format=yuv420p" -c:v libx264 -crf 14 -preset veryfast "$1"; }

# blendt <out> <a> <b-video-or-png> <sec> <size> <from> <over>: A dissolves into B
# between <from> and <from+over> seconds, then holds B. Exact frame count.
blendt() {
  local out="$1" a="$2" b="$3" d="$4" size="$5" o="$6" j="$7" n inb
  n=$(awk "BEGIN{printf \"%d\", $d*$FPS + 0.5}")
  case "$b" in *.png) inb=(-loop 1 -framerate "$FPS" -t "$d" -i "$b") ;; *) inb=(-i "$b") ;; esac
  ffmpeg -y -v error -i "$a" "${inb[@]}" -filter_complex \
    "[0]setpts=PTS-STARTPTS,setsar=1,format=yuv420p[a];[1]scale=${size/x/:}:flags=lanczos,setsar=1,format=yuv420p,setpts=PTS-STARTPTS[b];[a][b]blend=all_expr='A+(B-A)*clip((T-$o)/$j\,0\,1)',format=yuv420p" \
    -frames:v "$n" -c:v libx264 -crf 14 -preset veryfast "$out"
}

# ---- legs 0-3 ---------------------------------------------------------------
#        leg variant  still sec z0    z1    cx0   cx1   cy0    cy1    [SX]
leg_cam 00 desktop "$S0" 8   1.00  1.18  0.50  0.50  0.50   0.575
cam "$TMP/leg01a.mp4"      "$S0" 6.5 1.18  6.00  0.50  0.50  0.575 0.853  desktop
cam "$TMP/leg01b.mp4"      "$S1" 3   6.00  1.60  0.50  0.50  0.853 0.66   desktop
xf  "$TMP/leg01-src.mp4"   "$TMP/leg01a.mp4" "$TMP/leg01b.mp4" 5 1.5
leg_cam 02 desktop "$S1" 8   1.60  1.04  0.50  0.50  0.66   0.515
leg_cam 03 desktop "$S2" 16  1.06  1.16  0.50  0.56  0.50   0.46
leg_cam 00 mobile  "$S0" 8   1.00  1.12  0.50  0.50  0.50   0.55   0.50
cam "$TMP/leg01a-m.mp4"    "$S0" 6.5 1.12  4.00  0.50  0.50  0.55  0.853  0.50
cam "$TMP/leg01b-m.mp4"    "$S1" 3   4.00  1.40  0.50  0.50  0.853 0.62   0.50
xf  "$TMP/leg01-m-src.mp4" "$TMP/leg01a-m.mp4" "$TMP/leg01b-m.mp4" 5 1.5
leg_cam 02 mobile  "$S1" 8   1.40  1.00  0.50  0.50  0.62   0.50   0.50
leg_cam 03 mobile  "$S2" 16  1.00  1.10  0.70  0.713 0.50   0.48   0.70
USED[01.desktop]="S0-dorm-2am-A + S1-dorm-730-A"; USED[01.mobile]="S0-dorm-2am-A + S1-dorm-730-A"; DUR[01]=8

# ---- legs 4-9: the still when it exists, else the colour field ---------------
# leg 4 coffee: push toward the marble table and the counter
if [ -f "$S3" ]; then leg_cam 04 desktop "$S3" 8 1.00 1.10 0.50 0.53 0.50 0.52
else solid 04 desktop 8 8C6A4F 8C6A4F; fi
if   [ -f "$S3P" ]; then leg_cam 04 mobile "$S3P" 8 1.00 1.08 0.50 0.52 0.50 0.53 0.50
elif [ -f "$S3" ];  then leg_cam 04 mobile "$S3"  8 1.00 1.08 0.45 0.46 0.50 0.53 0.45
else solid 04 mobile 8 8C6A4F 8C6A4F; fi
# leg 5 library: along the reading table toward the readers
if [ -f "$S4" ]; then
  leg_cam 05 desktop "$S4" 8 1.00 1.10 0.50 0.47 0.50 0.52
  leg_cam 05 mobile  "$S4" 8 1.00 1.08 0.42 0.41 0.50 0.52 0.42
else solid 05 desktop 8 8C6A4F 6E7466; solid 05 mobile 8 8C6A4F 6E7466; fi
# leg 6 career fair: over the booth table into the hall
if [ -f "$S5" ]; then
  leg_cam 06 desktop "$S5" 8 1.00 1.10 0.50 0.48 0.50 0.48
  leg_cam 06 mobile  "$S5" 8 1.00 1.08 0.47 0.47 0.50 0.48 0.47
else solid 06 desktop 8 6E7466 9AA3AD; solid 06 mobile 8 6E7466 9AA3AD; fi
# leg 7 weight gym: slow push across the floor, the plyo box (character spot) stays in frame
if [ -f "$S6" ]; then
  leg_cam 07 desktop "$S6" 8 1.00 1.10 0.50 0.50 0.50 0.53
  leg_cam 07 mobile  "$S6" 8 1.00 1.08 0.50 0.50 0.50 0.53 0.50
else solid 07 desktop 8 9AA3AD 5C6470; solid 07 mobile 8 9AA3AD 5C6470; fi
# leg 8 college bar: drift right toward the friends and the pale table patch (character spot)
if [ -f "$S7" ]; then
  leg_cam 08 desktop "$S7" 8 1.00 1.12 0.54 0.60 0.50 0.56
  leg_cam 08 mobile  "$S7" 8 1.00 1.08 0.68 0.70 0.52 0.56 0.68
else solid 08 desktop 8 5C6470 4A2E26; solid 08 mobile 8 5C6470 4A2E26; fi
# leg 9 rooftop: dusk dissolves to night in place, same camera on both stills
if [ -f "$S8" ]; then
  leg_cam 09 desktop "$S8" 8 1.00 1.10 0.50 0.50 0.52 0.48
  leg_cam 09 mobile  "$S8" 8 1.00 1.08 0.45 0.45 0.52 0.48 0.45
  if [ -f "$S8N" ]; then
    cam "$TMP/leg09n.mp4"   "$S8N" 8 1.00 1.10 0.50 0.50 0.52 0.48 desktop
    cam "$TMP/leg09n-m.mp4" "$S8N" 8 1.00 1.08 0.45 0.45 0.52 0.48 0.45
    blendt "$TMP/leg09-dn.mp4"   "$TMP/leg09-src.mp4"   "$TMP/leg09n.mp4"   8 "$DSIZE" 2.4 4.0
    blendt "$TMP/leg09-m-dn.mp4" "$TMP/leg09-m-src.mp4" "$TMP/leg09n-m.mp4" 8 "$MSIZE" 2.4 4.0
    mv -f "$TMP/leg09-dn.mp4" "$TMP/leg09-src.mp4"; mv -f "$TMP/leg09-m-dn.mp4" "$TMP/leg09-m-src.mp4"
    USED[09.desktop]="S8-rooftop-A -> S8n-rooftop-night-A"; USED[09.mobile]="S8-rooftop-A -> S8n-rooftop-night-A"
  fi
else solid 09 desktop 8 4A2E26 0D1426; solid 09 mobile 8 4A2E26 0D1426; fi

# ---- encode, last leg first (each room join needs the NEXT encoded clip) ----
for n in 09 08 07 06 05 04 03 02 01 00; do
  src="$TMP/leg$n-src.mp4"; msrc="$TMP/leg$n-m-src.mp4"
  case "$n" in 02|03|04|05|06|07|08)
    nx=$(printf '%02d' $((10#$n + 1)))
    ffmpeg -y -v error -i "$HERE/leg$nx.mp4"   -frames:v 1 "$TMP/first$nx.png"
    ffmpeg -y -v error -i "$HERE/leg$nx-m.mp4" -frames:v 1 -vf "scale=${MSIZE/x/:}:flags=lanczos" "$TMP/first$nx-m.png"
    o=$(awk "BEGIN{print ${DUR[$n]} - $JOIN - $HOLD}")
    blendt "$TMP/leg$n-join.mp4"   "$src"  "$TMP/first$nx.png"   "${DUR[$n]}" "$DSIZE" "$o" "$JOIN"
    blendt "$TMP/leg$n-m-join.mp4" "$msrc" "$TMP/first$nx-m.png" "${DUR[$n]}" "$MSIZE" "$o" "$JOIN"
    src="$TMP/leg$n-join.mp4"; msrc="$TMP/leg$n-m-join.mp4"
    TAIL[$n]="[$o, $(awk "BEGIN{print $o + $JOIN}")]"
  ;; esac
  crf=""; [ "$n" = 03 ] && crf=24
  bash "$ENC" "$src"  "$HERE/leg$n.mp4"   desktop $crf
  bash "$ENC" "$msrc" "$HERE/leg$n-m.mp4" mobile
  # Posters come from the ENCODED clips, never the source render.
  ffmpeg -y -v error -i "$HERE/leg$n.mp4"   -frames:v 1 -quality 82 "$HERE/p$n.webp"
  ffmpeg -y -v error -i "$HERE/leg$n-m.mp4" -frames:v 1 -quality 82 "$HERE/p$n-m.webp"
done

# ---- seam check: last frame of N vs first frame of N+1, on the encoded files --
for n in 0 1 2 3 4 5 6 7 8; do
  a=$(printf '%02d' $n); b=$(printf '%02d' $((n + 1)))
  for s in "" "-m"; do
    ffmpeg -y -v error -sseof -0.05 -i "$HERE/leg$a$s.mp4" -frames:v 1 "$TMP/sl.png"
    ffmpeg -y -v error -i "$HERE/leg$b$s.mp4" -frames:v 1 "$TMP/sf.png"
    p=$(ffmpeg -i "$TMP/sl.png" -i "$TMP/sf.png" -lavfi psnr -f null - 2>&1 | grep -o 'average:[^ ]*' | cut -d: -f2)
    log "seam $a$s -> $b$s  PSNR $p dB"
  done
done

# ---- CAM block in site.js ------------------------------------------------------
{
  echo "  /* CAM:BEGIN  generated by assets/placeholder/make.sh on $(date '+%Y-%m-%d %H:%M'). Do not edit by hand. */"
  echo "  var CAM = {"
  first=1
  for n in 00 02 03 04 05 06 07 08 09; do
    [ -n "${CAMD[$n]:-}${CAMM[$n]:-}" ] || continue
    [ $first = 1 ] || echo ","
    first=0
    printf "    %d: {\n      dur: %s, tail: %s,\n      desktop: %s,\n      mobile: %s\n    }" \
      "$((10#$n))" "${DUR[$n]}" "${TAIL[$n]:-null}" "${CAMD[$n]:-null}" "${CAMM[$n]:-null}"
  done
  echo ""
  echo "  };"
  echo "  /* CAM:END */"
} > "$TMP/cam-block.js"
if grep -q 'CAM:BEGIN' "$SITEJS" && grep -q 'CAM:END' "$SITEJS"; then
  blk="$TMP/cam-block.js" awk '
    /CAM:BEGIN/ { f = ENVIRON["blk"]; while ((getline l < f) > 0) print l; close(f); skip = 1; next }
    /CAM:END/   { skip = 0; next }
    !skip       { print }
  ' "$SITEJS" > "$TMP/site.js.new" && cat "$TMP/site.js.new" > "$SITEJS"
  log "CAM block rewritten in site.js"
else
  log "WARNING: CAM markers not found in site.js, camera NOT synced"
fi

log "what each leg used:"
for n in 00 01 02 03 04 05 06 07 08 09; do
  log "  leg $n  desktop: ${USED[$n.desktop]:-?}   mobile: ${USED[$n.mobile]:-?}"
done
ls -la "$HERE"
