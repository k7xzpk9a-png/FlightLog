# Quickstart

```bash
node specs/001-vtn-bilan-ui/check.mjs
python3 -m http.server 8080
```

Open http://localhost:8080 at 375 px width, then:
1. Paramètres → import `carnet-migrated.json` (local only, not committed).
2. Bilans → Carrière: one « EC225/H225 » row; tables by machine, role, year; milestone 1000 h.
3. Nouveau vol: fields prefilled; type « 1:30 » in Jour → echo « 1 h 30 »; VTN 0.5; save → detail shows « VTN 30 min ».
