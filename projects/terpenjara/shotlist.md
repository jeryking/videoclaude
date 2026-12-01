# Shotlist — 1080×1920, 30fps, 1080 frame (36.0s). Crossfade 10f pada setiap potongan.
Sumber: A = public/assets/terpenjara/cover.png (potongan x,y,lebar dalam piksel sumber; nisbah 9:16), B = public/assets/terpenjara/dai.jpg, VO = public/assets/terpenjara/voiceover.wav (SuaraBM, Zephyr) bermula f9.
Masa frasa VO diukur dengan `silencedetect` (−38 dB, 0.18s); frame mutlak = (saat + 0.3) × 30.

| # | Frame | Frasa VO (saat dalam fail) | Visual / gerak | On-screen text (cue mutlak) |
|---|---|---|---|---|
| 1 | 0–166 | "Kita dah sedar kita terluka." 0.00–1.65 · "Tapi kenapa… masih rasa tersekat?" 2.28–4.73 | A katil (0,300,410 → 20,310,380), fade dari hitam | "Dah sedar / **terluka.**" f9–70 · "Tapi kenapa / **masih tersekat?**" f72–162 |
| 2 | 166–296 | "Masih berdebar, bila satu nama muncul di skrin telefon." 5.72–9.14 | A pasu & meja sisi (170,200,330 → 175,170,310) | "Masih berdebar / **bila satu nama / muncul di skrin.**" f176–290 |
| 3 | 296–410 | "Masih jawab okay… walaupun hati tak okay." 10.04–12.89 | A jalur cahaya lantai | "Masih jawab “okay”, / **walaupun tak.**" f304–402 |
| 4 | 410–548 | "Masih menunggu satu ayat, yang mungkin takkan pernah sampai." 13.90–17.41 | A pintu jauh, malap | "Masih menunggu satu ayat / **yang mungkin / takkan sampai.**" f418–540 |
| 5 | 548–688 | "Peristiwa sudah berlalu. Tetapi hati masih terikat." 18.49–22.23 | A pintu, tolak masuk, cahaya naik | "Peristiwa sudah berlalu. / **Tetapi hati / masih terikat.**" f556–684 |
| 6 | 688–800 | "Ada yang menahan kita, walaupun tiada yang mengunci." 23.00–25.85 | A masuk ke cahaya pintu, 25f akhir jadi putih hangat | "Ada yang menahan kita, / **walaupun tiada / yang mengunci.**" f694–785 |
| 7 | 800–872 | "Terpenjara Tanpa Sedar." 26.73–28.07 | Buku (pendedahan) dari kilauan putih, putaran 3D | none — tajuk pada muka depan buku |
| 8 | 872–950 | "Buku terbaru Da'i Izzhar Nazri." 28.54–30.63 | B dalam bingkai pintu bercahaya, pintu "terbuka" | "Buku terbaru / **Da’i Izzhar Nazri**" f876–950 |
| 9 | 950–1080 | "Dapatkan di tanpasedar dot com." 31.17–33.18, kemudian senyap ~2.2s | Buku hampir lurus, perlahan | "Dapatkan di / **tanpasedar.com** / **RM79**" (RM79 warna hangat, 1.3×) f952–1080 (kekal hingga akhir) |

Jumlah: 166+130+114+138+140+112+72+78+130 = 1080 frame.

# Versi iklan 15s — `Terpenjara-Promo-15s`, 450 frame
VO: `public/assets/terpenjara/voiceover-15s.wav` dibina oleh `projects/terpenjara/make-vo-15s.sh` daripada take SuaraBM penuh (kelajuan & pic asal; potongan di dalam jeda). Fade pembuka 3f supaya bingkai pertama/thumbnail nampak gambar.

| # | Frame | Frasa VO (saat dalam potongan) | Visual | On-screen text (cue mutlak) |
|---|---|---|---|---|
| 1 | 0–148 | "Kita dah sedar kita terluka." 0.15–1.80 · "Tapi kenapa… masih rasa tersekat?" 2.18–4.63 | A katil | "Dah sedar / **terluka.**" f4–62 · "Tapi kenapa / **masih tersekat?**" f63–145 |
| 2 | 148–245 | "Ada yang menahan kita, walaupun tiada yang mengunci." 5.12–7.97 | A tolak masuk ke cahaya pintu, putih 18f akhir | "Ada yang menahan kita, / **walaupun tiada / yang mengunci.**" f152–240 |
| 3 | 245–300 | "Terpenjara Tanpa Sedar." 8.44–9.78 | Buku (pendedahan) dari kilauan | none |
| 4 | 300–370 | "Buku terbaru Da'i Izzhar Nazri." 10.13–12.22 | Penulis dalam bingkai pintu | "Buku terbaru / **Da’i Izzhar Nazri**" f302–370 |
| 5 | 370–450 | "Dapatkan di tanpasedar dot com." 12.58–14.59 | Buku hampir lurus | "Dapatkan di / **tanpasedar.com** / **RM79**" f372–450 (kekal) |
