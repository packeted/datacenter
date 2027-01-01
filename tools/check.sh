#!/bin/zsh
# Are all page scripts well formed?
cd "$(dirname "$0")/.." && mkdir -p work/v && for f in site/js/*.js site/js/story/*.js; do t=work/v/chk_$$.mjs; cp $f $t; node --check $t 2>&1 | head -5 | cut -c1-300 | sed "s|^|$f: |"; rm -f $t; done
