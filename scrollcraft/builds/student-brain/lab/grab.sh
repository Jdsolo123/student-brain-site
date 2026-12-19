#!/bin/bash
# usage: grab.sh mark | grab.sh NAME   (moves newest Gemini download newer than marker into assets/src/NAME)
D="C:/Users/jeffs/Downloads"; M="C:/Users/jeffs/AppData/Local/Temp/claude/s/164168611524/scratchpad/.grabmark"
S="$D/student-brain-site/scrollcraft/builds/student-brain/assets/src"
if [ "$1" = mark ]; then touch "$M"; echo marked; exit 0; fi
for i in $(seq 1 30); do
  f=$(find "$D" -maxdepth 1 -name 'Gemini_Generated_Image_*' -newer "$M" ! -name '*.crdownload' -printf '%T@ %p\n' 2>/dev/null | sort -nr | head -1 | cut -d' ' -f2-)
  if [ -n "$f" ]; then sleep 1; mv "$f" "$S/$1" && echo "moved $(basename "$f") -> $1"; touch "$M"; exit 0; fi
  sleep 1
done
echo "NO NEW DOWNLOAD"; exit 1
