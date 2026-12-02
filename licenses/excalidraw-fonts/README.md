# Excalidraw font licences

The whiteboard serves Excalidraw's fonts itself (vite.config.ts copies them
from `@excalidraw/excalidraw/dist/prod/fonts` into `dist/excalidraw-assets/fonts`).
The npm package ships the font files without their licence texts, so they are
kept here and the build copies each one next to its fonts as `LICENSE.txt`.
The build fails if a font family has no licence file here.

| Family | Licence | Source |
|---|---|---|
| Assistant | OFL-1.1 | https://github.com/google/fonts/blob/main/ofl/assistant/OFL.txt |
| Cascadia | OFL-1.1 | https://github.com/microsoft/cascadia-code/blob/main/LICENSE |
| ComicShanns | MIT | https://github.com/shannpersand/comic-shanns/blob/master/LICENSE |
| Excalifont | OFL-1.1 | font name table, via excalidraw/excalidraw packages/excalidraw/fonts/Excalifont/index.ts; OFL text from the Nunito file |
| Liberation | OFL-1.1 | https://github.com/liberationfonts/liberation-fonts/blob/main/LICENSE |
| Lilita | OFL-1.1 | https://github.com/google/fonts/blob/main/ofl/lilitaone/OFL.txt |
| Nunito | OFL-1.1 | https://github.com/google/fonts/blob/main/ofl/nunito/OFL.txt |
| Virgil | OFL-1.1 | https://github.com/excalidraw/virgil/blob/main/LICENSE.md |
| Xiaolai | OFL-1.1 | https://github.com/lxgw/kose-font/blob/master/OFL.txt |

Fetched 2026-12-01.
