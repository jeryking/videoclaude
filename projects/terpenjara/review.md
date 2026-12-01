# Review — out/terpenjara-v3-suarabm.mp4 (2026-12-01)

| Check | Result | Evidence |
|---|---|---|
| Story | pass | Soalan → 3 tanda → subtajuk & tagline → buku → penulis → CTA |
| Direction | pass | Palet & Inter Display dari muka depan; gelap → cahaya pintu |
| Readability | pass (statik) | Bingkai 216×384 diperiksa pada setiap frasa; gradien bawah pada babak bertext |
| Clean frame | pass | Tiada label sudut/watermark/progres; tajuk asal hanya pada objek buku |
| Text purpose & exit | pass | Setiap cue dalam tempoh frasa VO; CTA kekal hingga f1079 (disengajakan) |
| Timing | pass | ffprobe: 1080×1920, 30fps, video 36.000s, audio AAC 48 kHz 36.011s |
| Media | perhatian | Potongan muka depan dibesarkan 2.6–4.5× → agak lembut, disorok dengan bijian |
| Sound | sebahagian | VO SuaraBM (Zephyr) disahkan dalam render: silence_start pertama 1.94s (= 1.65s + 0.3s ofset), mean −21 dB, max −2.8 dB. **Belum didengar** — sebutan, nada dan kejelasan perlu didengar oleh manusia. Tiada muzik |
| Technical | pass | `npm run typecheck` lulus; render Remotion + Chromium setempat |
| Rights & truth | perhatian | Muka depan, gambar penulis dan audio dibekalkan pengguna; produk disahkan di tanpasedar.com. Tiada harga/testimoni |
| Gerak | sebahagian | Bingkai sampel sahaja; belum ditonton pada kelajuan biasa |

# Review — out/terpenjara-iklan-15s.mp4 (2026-12-01)
- Timing: pass — ffprobe video 15.000s, audio 15.019s; 1080×1920, 30fps.
- Sound: sebahagian — silencedetect pada VO 15s mengesahkan jeda di 1.80/4.63/7.97/9.78/12.22/14.59s seperti dirancang; potongan berada dalam jeda dengan fade 20–30ms. **Belum didengar** — sambungan antara ayat perlu didengar.
- First frame: pass — f3 sudah menunjukkan babak bilik (fade pembuka 3f).
- Text/clean frame: pass (statik) — bingkai sampel pada setiap cue & potongan.

# Review — versi bermuzik (2026-12-01): out/terpenjara-36s-muzik.mp4, out/terpenjara-iklan-15s-muzik.mp4
- Technical: pass — 36.000s / 15.000s, AAC 192k; −14.1 LUFS bersepadu, puncak −1.4 dBFS (ebur128).
- Balance: pass (meter) — versi 15s, RMS semasa ucapan: VO −18 hingga −20 dB, muzik −35 hingga −41 dB (15–22 dB di bawah suara); dalam jeda muzik naik ke ≈ −32 dB.
- Sound: **belum didengar** — kejelasan suara, rasa muzik dan peralihan perlu didengar oleh manusia, termasuk pada pembesar suara telefon.
- Rights: muzik dibekalkan pengguna (nama fail menunjukkan Pixabay Music, atlasaudio, 510218); lesen tidak disemak oleh agent.

# Review — versi berharga (2026-12-01): out/terpenjara-iklan-15s-harga.mp4, out/terpenjara-36s-harga.mp4
- Truth: pass — RM79 disahkan semula di WooCommerce tanpasedar.com (produk 7056) sebelum dipaparkan. Kemas kini video jika harga berubah atau ada promosi.
- Readability/placement: pass (statik) — kumpulan CTA dinaikkan ke 16.5% dari bawah supaya tidak dilindungi kapsyen/butang Reels/TikTok; tidak bertindih dengan buku.
- Timing: pass — 15.000s / 36.000s, audio campuran tidak berubah.
