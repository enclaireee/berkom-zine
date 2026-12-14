import { LearningModule } from "@/types/quiz";

export const PART2_MODULES: LearningModule[] = [
  {
    id: "conditionals",
    issueNumber: "03",
    title: "Logika Boolean & Percabangan",
    subtitle:
      "Prioritas operator logika, membership in/not in, nested if, reverse tracing, & chained ternary",
    examWeight: "~10% UAS",
    accentTag: "LOGIC FLOW",
    readingMinutes: 11,
    summary:
      "Soal percabangan di UAS jarang sekadar menanya `if x > 0`. Biasanya kamu diminta mengevaluasi ekspresi boolean panjang tanpa kurung lengkap, membedakan banyak `if` sejajar dengan `if/elif`, atau melakukan reverse tracing untuk mencari nilai input dari output yang diminta.",
    introParagraphs: [
      "Kalau program tanpa percabangan ibarat kereta yang cuma bisa jalan lurus di satu rel, maka logika Boolean dan percabangan (`if`, `elif`, `else`) adalah wesel yang membuat programmu bisa mengambil keputusan. Setiap kali aplikasi mengecek apakah password benar, menentukan kategori nilai A/B/C, atau memberi diskon belanja, di balik layar ada ekspresi Boolean yang dinilai menjadi `True` atau `False`.",
      "Di UAS Berkom, bab ini menyumbang sekitar 10% soal dan hampir semuanya menguji ketelitian membaca alur. Kamu tidak perlu menghafal rumus rumit — cukup kuasai lima senjata inti: urutan prioritas operator logika, cara kerja `in`/`not in`, perbedaan `if` sejajar vs `if/elif/else`, aturan nested `if`, serta trik reverse tracing di angka perbatasan.",
    ],
    sections: [
      {
        heading: "1. Logika Boolean & Urutan Prioritas Operator",
        paragraphs: [
          "Di Python, setiap kondisi pada akhirnya selalu menyusut menjadi satu dari dua nilai Boolean: `True` atau `False`. Kita menggabungkan beberapa kondisi memakai tiga operator logika utama: `not` (membalik kebenaran), `and` (bernilai `True` hanya jika KEDUA sisi `True`), dan `or` (bernilai `True` cukup jika SALAH SATU sisi `True`).",
          "Masalahnya, soal UAS sangat suka menulis ekspresi logika panjang tanpa tanda kurung yang lengkap. Sama seperti di matematika di mana perkalian selalu dikerjakan sebelum penjumlahan, Python juga punya hierarki prioritas yang baku: (1) tanda kurung `()`, (2) operator perbandingan & membership (`==`, `!=`, `<`, `>`, `<=`, `>=`, `in`, `not in`), (3) `not`, (4) `and`, dan paling terakhir (5) `or`.",
          "Jadi, kalau kamu melihat ekspresi seperti `True or False and False`, jangan langsung membacanya mentah-mentah dari kiri ke kanan! Karena `and` lebih kuat daripada `or`, Python mengikat `False and False` terlebih dahulu (hasilnya `False`), barulah mengevaluasi `True or False` yang menghasilkan `True`. Biasakan memberi garis bawah atau kurung bayangan di kertas coretan setiap kali bertemu ekspresi gabungan.",
        ],
        analogy: {
          title: "Analogi Prioritas Matematika",
          text: "Bayangkan `not` seperti tanda minus di depan angka (`-x`), `and` seperti perkalian (`×`), dan `or` seperti penjumlahan (`+`). Sama seperti `1 + 0 × 0` dikerjakan perkaliannya dulu menjadi `1 + 0 = 1`, ekspresi `True or False and False` juga dikerjakan `and`-nya dulu menjadi `True or False = True`.",
        },
        code: `a = True
b = False
c = True

# 1) Tanpa kurung lengkap: and lebih kuat daripada or
print(True or False and False)   # True or (False and False) -> True

# 2) Pola UAS: evaluasi ekspresi bertahap
if not (a or b) and c:
    print("X")
elif a and (not b or c):
    print("Y")
else:
    print("Z")`,
        codeCaption:
          "Urutan evaluasi operator Boolean: () -> perbandingan/in -> not -> and -> or.",
        output: `True
Y`,
        traceTable: {
          headers: ["Ekspresi", "Langkah 1 (Kurung / not)", "Langkah 2 (and)", "Langkah 3 (or) / Hasil"],
          rows: [
            ["True or False and False", "-", "False and False -> False", "True or False -> True"],
            ["not (a or b) and c", "(a or b) -> True; not True -> False", "False and True -> False", "False (skip blok X)"],
            ["a and (not b or c)", "not b -> True; (True or True) -> True", "True and True -> True", "True (cetak Y!)"],
          ],
        },
        wrongVsRight: {
          wrong: `True or False and False
# Salah: dibaca dari kiri ke kanan
# (True or False) and False -> True and False -> False`,
          right: `True or False and False
# Benar: kerjakan 'and' dulu baru 'or'
# True or (False and False) -> True or False -> True`,
          why: "Operator `and` selalu memiliki prioritas lebih tinggi daripada `or`. Jika ingin `or` dieksekusi lebih dulu, tanda kurung `()` wajib ditulis eksplisit.",
        },
        trap: "Jangan sampai tertukar saat terburu-buru di ujian: urutannya selalu `not` -> `and` -> `or`, bukan dari kiri ke kanan!",
        quickCheck: {
          question:
            "Dengan `a = True`, `b = True`, dan `c = False`, apa hasil dari `a or b and c` dibandingkan dengan `(a or b) and c`?",
          answer:
            "`a or b and c` menghasilkan `True` (karena `b and c` dievaluasi dulu menjadi `False`, lalu `True or False` -> `True`). Sedangkan `(a or b) and c` menghasilkan `False` (karena kurung memaksa `True or True` dulu -> `True`, lalu `True and False` -> `False`).",
        },
      },
      {
        heading: "2. Membership (in / not in) & Banyak if Sejajar vs if/elif/else",
        paragraphs: [
          "Operator `in` dan `not in` (membership operator) digunakan untuk mengecek apakah suatu potongan teks (substring) ada di dalam string, atau apakah suatu elemen ada di dalam list, tuple, maupun key dictionary. Khusus pada string, ada dua aturan ketat yang sering jadi jebakan: pencariannya bersifat **case-sensitive** (`'C' in 'cloud'` bernilai `False`) dan karakternya harus muncul berurutan persis (`'cd' in 'cloud'` bernilai `False`, walau `'c'` dan `'d'` sama-sama ada).",
          "Nah, di soal UAS, operator `in` sering dipasangkan dengan jebakan struktur percabangan: menaruh beberapa blok `if` secara sejajar tanpa `elif`. Ketika kamu menulis beberapa `if` terpisah di level indentasi yang sama, Python menganggap masing-masing `if` sebagai pertanyaan independen. Semuanya akan dicek satu per satu, sehingga program bisa mencetak lebih dari satu baris output!",
          "Sebaliknya, pada satu rantai `if / elif / else`, seluruh cabang saling eksklusif (hanya boleh memilih paling banyak satu pemenang). Begitu Python menemukan satu cabang yang bernilai `True`, blok di dalamnya dieksekusi dan semua `elif`/`else` di bawahnya langsung dilewati tanpa pernah dicek lagi.",
        ],
        analogy: {
          title: "Analogi Daftar Belanja vs Loket Antrean",
          text: "Beberapa `if` sejajar itu seperti checklist daftar belanja: kamu mengecek setiap item satu per satu, dan semua barang yang cocok boleh masuk keranjang sekaligus. Sedangkan `if / elif / else` ibarat satu tiket masuk gedung: begitu kamu masuk lewat loket pertama yang sesuai, loket-loket berikutnya otomatis ditutup buatmu.",
        },
        code: `room = "cloud"

# Cek membership string (case-sensitive & harus berurutan)
print("oo" in room)      # False (huruf 'o' cuma satu)
print("C" in room)       # False (case-sensitive: 'c' kecil != 'C' besar)

# Banyak if sejajar -> SEMUA dicek independen!
if "f" in room or "u" in room:
    print("confused")    # False or True -> True -> cetak!
if "c" in room and "d" in room:
    print("confined")    # True and True -> True -> ikut tercetak!`,
        codeCaption:
          "Studi kasus `room = \"cloud\"`: kedua blok `if` sejajar dievaluasi sehingga mencetak dua baris.",
        output: `False
False
confused
confined`,
        traceTable: {
          headers: ["Kondisi", "Sub-ekspresi", "Hasil Boolean", "Aksi Program"],
          rows: [
            ['"oo" in room', '"oo" tidak ada di "cloud"', "False", "Cetak False"],
            ['"C" in room', '"C" kapital != "c" kecil', "False", "Cetak False"],
            ['if "f" in room or "u" in room', "False or True", "True", 'Cetak "confused"'],
            ['if "c" in room and "d" in room', "True and True", "True", 'Cetak "confined" (tetap dicek!)'],
          ],
        },
        wrongVsRight: {
          wrong: `if "f" in room or "u" in room:
    print("confused")
if "c" in room and "d" in room:
    print("confined")
# Output: "confused" DAN "confined" (karena keduanya if sejajar)`,
          right: `if "f" in room or "u" in room:
    print("confused")
elif "c" in room and "d" in room:
    print("confined")
# Output: hanya "confused" (elif dilewati karena if sudah True)`,
          why: "Gunakan `elif` jika cabang-cabang tersebut seharusnya saling eksklusif. Saat membaca soal UAS, selalu cek kata kunci di awal baris: apakah `if` baru atau `elif`?",
        },
        trap: "Jangan otomatis berhenti membaca kode begitu menemukan satu `if` yang `True`! Periksa baris di bawahnya: kalau tertulis `if` (bukan `elif`), Python WAJIB tetap mengeceknya.",
        quickCheck: {
          question:
            'Jika `room` diubah menjadi `"Cloud"` (dengan huruf C kapital), apa saja yang dicetak oleh dua blok `if` sejajar pada kode di atas?',
          answer:
            'Hanya `"confused"`. Pada `if` pertama, `"u" in "Cloud"` bernilai `True`. Pada `if` kedua, `"c" in "Cloud"` bernilai `False` karena pencarian `in` bersifat case-sensitive (`"c"` != `"C"`), sehingga `False and True` menjadi `False`.',
        },
      },
      {
        heading: "3. Nested if / elif / else: Mengapa elif Luar Dilewati?",
        paragraphs: [
          "Nested conditional adalah percabangan yang berada di dalam cabang percabangan lain. Di Python, tidak ada tanda kurung kurawal `{}` — hubungan induk dan anak ditentukan sepenuhnya oleh **indentasi** (spasi di awal baris). Setiap `elif` atau `else` selalu berpasangan dengan `if` terdekat di atasnya yang memiliki tingkat indentasi sama persis.",
          "Ada satu kesalahpahaman klasik yang sering memakan korban di UAS: banyak mahasiswa mengira bahwa jika `if` luar bernilai `True`, lalu `if` di dalamnya ternyata `False`, Python akan mundur keluar dan mencoba mengecek `elif` luar. Ini SALAH besar!",
          "Aturan emasnya sederhana: begitu kondisi `if` luar terpenuhi (`True`), Python sudah berkomitmen masuk ke cabang luar tersebut. Seluruh cabang `elif` dan `else` milik struktur luar langsung gugur permanen — bahkan meskipun kondisi `elif` luar sebenarnya bernilai `True`, dan bahkan jika di dalam blok luar tidak ada satu pun baris yang tercetak.",
        ],
        analogy: {
          title: "Analogi Masuk Gedung Lalu Memilih Ruangan",
          text: "Anggap `if` luar sebagai Gedung A dan `elif` luar sebagai Gedung B. Begitu satpam mengizinkanmu masuk ke Gedung A, kamu hanya akan berurusan dengan ruangan-ruangan di dalam Gedung A (`if`/`else` dalam). Walaupun ruang rapat pertama di Gedung A penuh, kamu tidak otomatis pindah ke Gedung B.",
        },
        code: `x = 10
y = 5

if x > 5:              # 10 > 5 -> True! Masuk ke blok outer if
    if y > 5:          # 5 > 5 -> False
        print("A")
    else:
        print("B")     # Jalan karena inner if False
elif x == 10:          # DILEWATI! Walau x == 10 itu True!
    print("C")
else:
    print("D")`,
        codeCaption:
          "Karena `x > 5` sudah `True`, cabang `elif x == 10` di level luar tidak akan pernah dievaluasi.",
        output: "B",
        traceTable: {
          headers: ["Langkah", "Baris yang Dicek", "Kondisi", "Keputusan Python"],
          rows: [
            ["1", "if x > 5:", "10 > 5 -> True", "Masuk blok outer if; tandai elif/else luar untuk di-skip"],
            ["2", "if y > 5:", "5 > 5 -> False", "Lewati print('A'), lanjut ke inner else"],
            ["3", "else: (dalam)", "Otomatis jalan", 'Cetak "B"'],
            ["4", "elif x == 10:", "Tidak dievaluasi", "Dilewati karena outer if sudah terpenuhi"],
          ],
        },
        wrongVsRight: {
          wrong: `if x > 5:
    if y > 5:
        print("A")
elif x == 10:
    print("C")
# Salah kira: karena y > 5 False, lanjut cetak "C"`,
          right: `if x > 5:
    if y > 5:
        print("A")
elif x == 10:
    print("C")
# Benar: tidak mencetak apa-apa (elif luar tetap di-skip!)`,
          why: "Gagalnya kondisi `if` di dalam TIDAK membatalkan fakta bahwa `if` luar sudah bernilai `True`. Setelah blok `if` luar selesai, eksekusi langsung melompat ke baris setelah seluruh rangkaian `if/elif/else` luar.",
        },
        trap: "Hati-hati membaca soal yang sengaja membuang `else` di dalam nested `if`! Kalau `if` luar `True` dan `if` dalam `False` tanpa `else`, hasilnya adalah tidak mencetak apa-apa — BUKAN melompat ke `elif` luar.",
        quickCheck: {
          question:
            'Pada kode `x = 10, y = 5` di atas, jika baris `else: print("B")` dihapus, apakah `"C"` atau `"D"` akan tercetak?',
          answer:
            'Tidak ada yang tercetak sama sekali. Karena `x > 5` sudah `True`, Python masuk ke blok `if` luar, mendapati `y > 5` bernilai `False`, selesai dari blok luar, dan langsung melewati `elif x == 10` maupun `else`.',
        },
      },
      {
        heading: "4. Strategi Reverse Tracing & Jebakan Batas (<= vs <)",
        paragraphs: [
          "Salah satu tipe soal favorit di UAS Berkom adalah **Reverse Tracing**: soal tidak menanyakan output dari input tertentu, melainkan membalik pertanyaannya — 'Nilai input manakah dari pilihan A/B/C/D yang akan membuat program mencetak kategori `large`?'.",
          "Cara tercepat dan paling anti-salah untuk menjawab reverse tracing adalah membayangkan rantai `if / elif / else` sebagai saringan bertingkat dari atas ke bawah. Agar sebuah nilai bisa mencapai cabang ke-3 (`large`), nilai tersebut HARUS gagal (`False`) di cabang ke-1 dan ke-2, lalu berhasil (`True`) di cabang ke-3. Artinya, setiap cabang di tengah selalu membentuk sebuah interval dengan batas bawah dan batas atas.",
          "Di sinilah pembuat soal sering menaruh jebakan mematikan: perbedaan antara tanda `<` (kurang dari, eksklusif) dan `<=` (kurang dari atau sama dengan, inklusif). Jika batas cabang `medium` ditulis `area <= 1.5 * threshold` (`<= 225`), maka angka tepat di garis batas seperti `225` masih tertangkap di `medium`, belum naik ke `large`!",
        ],
        analogy: {
          title: "Analogi Saringan Bertingkat",
          text: "Bayangkan batu-batu disaring lewat tiga ayakan dari lubang paling kecil ke paling besar. Ayakan pertama menangkap semua batu berukuran <= 120. Yang lolos jatuh ke ayakan kedua (<= 225). Batu yang ukurannya pas 225 bakal tersangkut di ayakan kedua — tidak akan pernah jatuh ke ayakan ketiga!",
        },
        code: `threshold = 150
area = 228

if area <= 0.8 * threshold:        # <= 120.0
    print("small")
elif area <= 1.5 * threshold:      # 120.0 < area <= 225.0
    print("medium")
elif area <= 1.8 * threshold:      # 225.0 < area <= 270.0
    print("large")
else:                              # area > 270.0
    print("extra large")`,
        codeCaption:
          "Studi kasus reverse tracing (pola UAS): hitung dulu batas numerik tiap cabang sebelum mengecek pilihan jawaban.",
        output: "large",
        traceTable: {
          headers: ["Kategori", "Syarat di Kode", "Interval Valid", "Uji Titik Kritis"],
          rows: [
            ["small", "area <= 0.8 * 150", "area <= 120", "120 -> small"],
            ["medium", "area <= 1.5 * 150", "120 < area <= 225", "225 -> medium (bukan large!)"],
            ["large", "area <= 1.8 * 150", "225 < area <= 270", "228 -> large; 270 -> large"],
            ["extra large", "else", "area > 270", "271 -> extra large"],
          ],
        },
        wrongVsRight: {
          wrong: `# Cari input supaya output "large"
# Salah: pilih area = 225 karena 1.5 * 150 = 225
# Padahal 225 <= 225 bernilai True -> masuk "medium"!`,
          right: `# Cari input supaya output "large"
# Benar: harus lolos <= 225 (jadi > 225) dan memenuhi <= 270
# Interval: 225 < area <= 270 -> contoh: area = 228`,
          why: "Pada rantai `elif` dengan operator `<=`, batas atas cabang sebelumnya bersifat inklusif. Maka batas bawah cabang berikutnya otomatis eksklusif (`>`).",
        },
        trap: "Pembuat soal UAS sangat gemar menyelipkan angka tepat di garis batas (seperti `120`, `225`, atau `270`) sebagai opsi pengecoh. Hitung dulu semua nilai batas di kertas coretan dan cek tanda `<` vs `<=` dengan teliti!",
        quickCheck: {
          question:
            'Pada kode `threshold = 150` di atas, jika soal meminta output `"extra large"`, apakah `area = 270` adalah jawaban yang benar?',
          answer:
            'Bukan! Karena `1.8 * 150 = 270.0` dan kondisinya memakai `<=`, maka `270 <= 270.0` bernilai `True` sehingga `area = 270` masih mencetak `"large"`. Untuk `"extra large"`, dibutuhkan angka lebih besar dari `270`, misalnya `271`.',
        },
      },
      {
        heading: "5. Chained Ternary Operator (if-else Satu Baris)",
        paragraphs: [
          "Selain blok `if/elif/else` bertingkat, Python juga punya **conditional expression** (sering disebut *ternary operator*) yang memungkinkan kita memilih sebuah nilai hanya dalam satu baris: `nilai_benar if kondisi else nilai_salah`. Fitur ini sangat praktis saat kita cuma ingin mengisi satu variabel berdasarkan kondisi singkat.",
          "Di soal UAS, ternary sering muncul dalam bentuk berantai (*chained ternary*), misalnya `\"A\" if nilai > 85 else \"B\" if nilai > 70 else \"C\"`. Meskipun terlihat padat, cara membacanya sebenarnya sangat mudah: baca saja lurus dari kiri ke kanan! Cek kondisi pertama; jika `True` langsung ambil nilai di sebelah kirinya. Jika `False`, loncat ke sebelah kanan `else` dan ulangi proses yang sama.",
          "Ada dua aturan sintaks yang wajib diingat agar tidak terjebak soal *spot-the-bug*: pertama, di dalam ternary TIDAK ADA kata kunci `elif` (kita merangkainya dengan `else ... if ... else ...`); kedua, bagian `else` paling akhir hukumnya WAJIB ada karena ternary adalah ekspresi yang harus selalu menghasilkan satu nilai.",
        ],
        analogy: {
          title: "Analogi Kalimat Sehari-hari",
          text: 'Sintaks ternary Python memang dirancang agar terdengar seperti kalimat bahasa Inggris: `"Dapat A kalau nilai > 85, kalau tidak dapat B kalau nilai > 70, kalau tidak dapat C."` Cukup baca dari kiri ke kanan sampai bertemu syarat pertama yang terpenuhi.',
        },
        code: `nilai = 80
hasil = "A" if nilai > 85 else "B" if nilai > 70 else "C"
print("Nilai 80 ->", hasil)

nilai2 = 70
hasil2 = "A" if nilai2 > 85 else "B" if nilai2 > 70 else "C"
print("Nilai 70 ->", hasil2)

# Bentuk if/elif/else yang 100% setara:
# if nilai > 85:
#     hasil = "A"
# elif nilai > 70:
#     hasil = "B"
# else:
#     hasil = "C"`,
        codeCaption:
          "Chained ternary dievaluasi dari kiri ke kanan dan ekuivalen dengan rantai `if / elif / else`.",
        output: `Nilai 80 -> B
Nilai 70 -> C`,
        traceTable: {
          headers: ["Input", "Cek 1 (nilai > 85)", "Cek 2 (nilai > 70)", "Nilai Akhir"],
          rows: [
            ["nilai = 80", "80 > 85 -> False (lanjut ke else)", "80 > 70 -> True", '"B"'],
            ["nilai2 = 70", "70 > 85 -> False (lanjut ke else)", "70 > 70 -> False (lanjut ke else)", '"C"'],
          ],
        },
        wrongVsRight: {
          wrong: `# SyntaxError 1: memakai elif di dalam ternary
hasil = "A" if nilai > 85 elif nilai > 70 "B" else "C"

# SyntaxError 2: tidak ada else di akhir
hasil = "Lulus" if nilai >= 60`,
          right: `# Valid: rangkai pakai else ... if ... else ...
hasil = "A" if nilai > 85 else "B" if nilai > 70 else "C"

# Valid: selalu tutup dengan else
hasil = "Lulus" if nilai >= 60 else "Remedial"`,
          why: "Ternary operator adalah sebuah ekspresi (bukan statement blok), sehingga tidak mengenal kata kunci `elif` dan wajib selalu memiliki cabang `else` penutup.",
        },
        trap: "Perhatikan tanda `>` vs `>=` di dalam chained ternary! Pada contoh di atas, `nilai2 = 70` menghasilkan `\"C\"` (bukan `\"B\"`) karena syaratnya `nilai2 > 70`, bukan `>= 70`.",
        quickCheck: {
          question:
            'Apa nilai variabel `status` dari baris `x = 0; status = "positif" if x > 0 else "negatif" if x < 0 else "nol"`?',
          answer:
            '`"nol"`. Kondisi pertama `0 > 0` bernilai `False`, lanjut ke kondisi kedua `0 < 0` yang juga `False`, sehingga Python mengambil nilai paling kanan setelah `else` terakhir yaitu `"nol"`.',
        },
      },
    ],
    cheatSheet: [
      {
        term: "Urutan Prioritas",
        detail: "`()` -> perbandingan/`in` -> `not` -> `and` -> `or`. Jangan baca mentah dari kiri ke kanan!",
      },
      {
        term: "in / not in String",
        detail: "Cek substring berurutan & case-sensitive (`'C' in 'cloud'` itu `False`).",
      },
      {
        term: "Banyak if Sejajar",
        detail: "Setiap `if` dievaluasi independen; bisa mengeksekusi lebih dari satu blok sekaligus.",
      },
      {
        term: "if / elif / else",
        detail: "Saling eksklusif — maksimal hanya 1 cabang yang berjalan, sisanya langsung di-skip.",
      },
      {
        term: "Nested if",
        detail: "Begitu `if` luar `True`, `elif`/`else` luar TIDAK akan pernah dicek lagi meski `if` dalam `False`.",
      },
      {
        term: "Reverse Tracing (<= vs <)",
        detail: "Tulis dulu interval numerik tiap cabang dan uji angka tepat di garis batas.",
      },
      {
        term: "Chained Ternary",
        detail: "`X if c1 else Y if c2 else Z` — dibaca kiri ke kanan, tanpa `elif`, wajib ada `else`.",
      },
    ],
  },
  {
    id: "loops",
    issueNumber: "04",
    title: "Perulangan (for, while & Pola)",
    subtitle:
      "range(), sentinel loop, break/continue, while-else/for-else, nested loops, & deret akumulator",
    examWeight: "~18% UAS (Terbesar)",
    accentTag: "HIGH FREQUENCY",
    readingMinutes: 14,
    summary:
      "Ini adalah bab dengan bobot soal PALING BESAR di UAS (~18%, hampir seperlima ujian!). Menguasai `range()`, sentinel `while`, posisi update sebelum/sesudah `continue`, rahasia `while-else`/`for-else`, serta tracing nested loop akan langsung mengamankan poin terbesar kamu.",
    introParagraphs: [
      "Kalau ada satu bab yang wajib kamu kuasai luar-dalam sebelum masuk ruang UAS Berkom, bab Perulangan inilah juaranya. Dari 80 pola soal UAS yang dianalisis, hampir 18% soal langsung menguji `for`, `while`, dan pola perulangan — belum termasuk soal list, fungsi, dan flowchart yang diam-diam juga memakai loop di dalamnya.",
      "Kabar baiknya, soal perulangan di UAS sangat terpola dan bisa ditaklukkan dengan satu kebiasaan sederhana: jangan pernah melacak loop di dalam kepala! Siapkan tabel coretan kecil (trace table) untuk mencatat nilai variabel di setiap iterasi. Di bab ini kita akan membedah enam pola utama yang paling sering muncul lengkap dengan tabel pelacakannya.",
    ],
    sections: [
      {
        heading: "1. Bedah Tuntas for & range(start, stop, step)",
        paragraphs: [
          "Perulangan `for` di Python digunakan ketika kita sudah tahu rentang atau koleksi data yang ingin ditelusuri. Pasangan sejatinya adalah `range()`, yang bisa dipanggil dalam tiga bentuk: `range(stop)` (mulai dari `0` naik `+1`), `range(start, stop)` (mulai dari `start` naik `+1`), dan `range(start, stop, step)` (mulai dari `start` melompat sebesar `step`).",
          "Ada tiga aturan emas `range()` yang wajib kamu hafal mati. Pertama, `stop` bersifat **eksklusif** — angka `stop` itu sendiri TIDAK pernah ikut masuk ke dalam barisan. Kedua, `step` boleh bernilai negatif untuk menghitung mundur (misalnya `range(5, 1, -1)` menghasilkan `5, 4, 3, 2`), asalkan `start > stop`; jika arah `step` berlawanan dengan `start` dan `stop`, hasilnya bukan error melainkan range kosong (0 iterasi).",
          "Aturan emas ketiga adalah jebakan UAS klasik: **semua argumen `range()` wajib bertipe integer (`int`)**! Jika kamu memasukkan angka desimal (`float`) seperti `range(0, 5, 0.5)` atau `range(-n, n, 2)` saat `n = 3.5`, Python langsung melempar `TypeError`.",
        ],
        analogy: {
          title: "Analogi Anak Tangga & Garis Larangan",
          text: "`start` adalah anak tangga tempat kakimu pertama kali berpijak, `step` adalah seberapa jauh lompatanmu tiap langkah, dan `stop` adalah garis merah yang DILARANG kamu injak. Begitu langkah berikutnya menyentuh atau melewati garis merah `stop`, kamu langsung berhenti.",
        },
        code: `# Memahami variasi range()
print(list(range(5)))          # [0, 1, 2, 3, 4]
print(list(range(3, 10, 2)))   # [3, 5, 7, 9] (10 tidak ikut!)
print(list(range(5, 1, -1)))   # [5, 4, 3, 2] (mundur)
print(list(range(2, 2)))       # [] (kosong -> 0 iterasi)

# Pola UAS: akumulator dengan range(3, 10, 2)
total = 0
for i in range(3, 10, 2):
    total = total + 2 - i
print("Total:", total)`,
        codeCaption:
          "Variasi `range()` dan contoh soal akumulator dengan `range(3, 10, 2)`.",
        output: `[0, 1, 2, 3, 4]
[3, 5, 7, 9]
[5, 4, 3, 2]
[]
Total: -16`,
        traceTable: {
          headers: ["Iterasi", "Nilai i", "Perhitungan (total + 2 - i)", "total Baru"],
          rows: [
            ["Awal", "-", "-", "0"],
            ["1", "3", "0 + 2 - 3", "-1"],
            ["2", "5", "-1 + 2 - 5", "-4"],
            ["3", "7", "-4 + 2 - 7", "-9"],
            ["4", "9", "-9 + 2 - 9", "-16"],
          ],
        },
        wrongVsRight: {
          wrong: `n = 3.5
for i in range(-n, n, 2):
    print(i)
# TypeError: 'float' object cannot be interpreted as an integer`,
          right: `n = 3
for i in range(-n, n, 2):   # i = -3, -1, 1
    print(i)`,
          why: "Fungsi `range()` di Python hanya menerima bilangan bulat (`int`). Jika input berasal dari pembagian `/` (yang menghasilkan `float`), ubah dulu dengan `int()` atau pakai pembagian bulat `//`.",
        },
        trap: "Kalau ada soal `for i in range(-n, n, 2)` dengan `n` bertipe `float` (misalnya `n = 3.5` atau hasil `n = 6 / 2` yaitu `3.0`), Python langsung melempar `TypeError`!",
        quickCheck: {
          question:
            "Berapa kali loop `for i in range(10, 2, -3):` berjalan, dan angka apa saja yang dihasilkan?",
          answer:
            "3 kali, yaitu `10`, `7`, dan `4`. Langkah berikutnya adalah `1`, yang sudah melewati batas eksklusif `2` (untuk arah mundur, harus berhenti saat `<= stop`), sehingga loop berakhir.",
        },
      },
      {
        heading: "2. while Loop & Pola Sentinel Loop (Berhenti saat Input -1)",
        paragraphs: [
          "Berbeda dengan `for` yang dipakai saat jumlah pengulangan sudah terukur, `while` dipakai ketika kita belum tahu berapa kali program harus mengulang — misalnya membaca angka dari pengguna terus-menerus sampai pengguna mengetik angka penanda berhenti tertentu. Selama kondisi `while` masih bernilai `True`, badan loop akan terus diulang.",
          "Pola `while` yang paling sering muncul di soal menulis kode UAS adalah **Sentinel Loop**. Sentinel adalah nilai khusus (misalnya `-1` atau `\"stop\"`) yang dipakai sebagai sinyal 'selesai input'. Pola paling bersih di Python menggunakan `while True:` diikuti pembacaan `input()`, pengecekan sentinel dengan `if angka == -1: break`, lalu baru memproses data tersebut.",
          "Mengapa pengecekan `if angka == -1: break` WAJIB diletakkan SEBELUM baris `total += angka`? Karena sentinel hanyalah tombol berhenti, BUKAN data yang boleh ikut dihitung! Kalau urutannya terbalik, angka `-1` bakal ikut masuk ke `total` dan merusak hasil akhir.",
        ],
        analogy: {
          title: "Analogi Mesin Kasir Supermarket",
          text: "Kasir terus memindai barang dan menambahkan harganya ke `total`. Begitu kasir memasukkan kode khusus `-1` (artinya semua barang sudah selesai dipindai), mesin harus langsung berhenti mencetak struk — jangan sampai kode `-1` ikut mengurangi tagihan pembeli!",
        },
        code: `# Pola UAS: menjumlahkan input sampai user mengetik -1
# Misalkan simulasi input user berturut-turut: 10, 25, 5, -1
total = 0
while True:
    angka = int(input("Masukkan angka (-1 untuk berhenti): "))
    if angka == -1:
        break          # Keluar DULU sebelum ditambah ke total!
    total += angka

print("Total:", total)`,
        codeCaption:
          "Pola sentinel loop yang benar: cek `-1` dan `break` sebelum menambahkan ke akumulator `total`.",
        output: "Total: 40",
        traceTable: {
          headers: ["Putaran", "Input (angka)", "angka == -1 ?", "Aksi", "total Setelahnya"],
          rows: [
            ["1", "10", "False", "total = 0 + 10", "10"],
            ["2", "25", "False", "total = 10 + 25", "35"],
            ["3", "5", "False", "total = 35 + 5", "40"],
            ["4", "-1", "True", "break (keluar loop)", "40 (tidak berkurang!)"],
          ],
        },
        wrongVsRight: {
          wrong: `total = 0
while True:
    angka = int(input("Angka: "))
    total += angka       # SALAH! -1 ikut dijumlahkan!
    if angka == -1:
        break
# Input 10, 25, 5, -1 -> Total jadi 39`,
          right: `total = 0
while True:
    angka = int(input("Angka: "))
    if angka == -1:      # BENAR! Cek sentinel dulu
        break
    total += angka
# Input 10, 25, 5, -1 -> Total tepat 40`,
          why: "Nilai sentinel `-1` hanya berfungsi sebagai tanda berhenti. Jika `total += angka` dijalankan sebelum pengecekan sentinel, `-1` akan ikut memotong nilai `total` sebesar 1.",
        },
        trap: "Selain salah urutan `break`, perhatikan juga tanda titik dua (`:`) di ujung baris `while` serta perubahan variabel kondisi. Loop `while` tanpa `:` langsung `SyntaxError`, dan `while` tanpa perubahan kondisi akan macet menjadi *infinite loop*.",
        quickCheck: {
          question:
            "Misal user memasukkan angka `8`, `12`, lalu `-1` ke versi kode yang SALAH (`total += angka` sebelum `if angka == -1: break`). Berapa nilai `total` yang tercetak?",
          answer:
            "`19`. Seharusnya `8 + 12 = 20`, tetapi karena `total += angka` dieksekusi sebelum `break`, nilai `-1` ikut ditambahkan sehingga `20 + (-1) = 19`.",
        },
      },
      {
        heading: "3. break vs continue & Jebakan Fatal Posisi Update Variabel",
        paragraphs: [
          "Dua perintah pengendali loop yang wajib dibedakan secara tajam adalah `break` dan `continue`. Perintah `break` langsung **menghentikan** loop terdalam seketika dan melompat ke kode setelah loop. Sedangkan `continue` hanya **melewati sisa baris di iterasi saat ini**, lalu langsung kembali ke atas untuk mengecek kondisi loop berikutnya.",
          "Di soal *predict-output* UAS, `continue` hampir selalu dikombinasikan dengan satu jebakan psikologis: **posisi update variabel (`x -= 2`) diletakkan di AWAL badan loop, sebelum `print()`**. Akibatnya, nilai yang dicetak bukanlah nilai `x` saat kondisi `while` dicek, melainkan nilai `x` SETELAH dikurangi!",
          "Efek samping paling mengejutkan dari pola ini terlihat di iterasi terakhir. Saat `x = 2`, syarat `while x > 0` masih bernilai `True`. Begitu masuk ke dalam loop, `x -= 2` mengubah `x` menjadi `0`, dan karena `print(x)` berada di bawahnya, angka `0` tetap ikut tercetak sebelum loop akhirnya berhenti pada pengecekan berikutnya!",
        ],
        analogy: {
          title: "Analogi Memutar Playlist Lagu",
          text: "`continue` itu seperti menekan tombol Next — lagu yang sedang main langsung dilewati, tetapi playlist tetap lanjut memutar lagu berikutnya. Sedangkan `break` itu seperti menekan tombol Stop — pemutar musik langsung berhenti total dan semua lagu sisanya tidak diputar.",
        },
        code: `x = 10
while x > 0:
    x -= 2          # Update dilakukan SEBELUM continue & print!
    if x == 4:
        continue    # Lewati print(4), langsung cek while x > 0 lagi
    print(x, end=" ")`,
        codeCaption:
          "Pola klasik UAS: perhatikan kenapa `4` hilang, tetapi `0` justru ikut tercetak!",
        output: "8 6 2 0 ",
        traceTable: {
          headers: ["Iterasi", "x saat cek (x > 0)", "x setelah x -= 2", "x == 4 ?", "Output"],
          rows: [
            ["1", "10 (True)", "8", "False", "8"],
            ["2", "8 (True)", "6", "False", "6"],
            ["3", "6 (True)", "4", "True -> continue!", "(dilewati)"],
            ["4", "4 (True)", "2", "False", "2"],
            ["5", "2 (True)", "0", "False", "0"],
            ["6", "0 (False)", "-", "-", "Loop berhenti"],
          ],
        },
        wrongVsRight: {
          wrong: `x = 10
while x > 0:
    if x == 4:
        continue    # BAHAYA! Melompati x -= 2 di bawahnya!
    print(x, end=" ")
    x -= 2          # Saat x == 4, baris ini tidak pernah disentuh -> Infinite Loop!`,
          right: `x = 10
while x > 0:
    x -= 2          # Update dulu sebelum continue -> aman!
    if x == 4:
        continue
    print(x, end=" ")`,
          why: "Di dalam `while` loop, jika `continue` berada di atas baris update counter (`x -= 2`), maka saat kondisi `continue` tercapai variabel `x` tidak akan pernah berubah lagi dan program terjebak *infinite loop*.",
        },
        trap: "Jangan terkecoh oleh header `while x > 0:` lalu langsung mengira `0` tidak mungkin tercetak! Karena `x -= 2` berjalan sebelum `print(x)`, saat `x = 2` ia berubah menjadi `0` dan langsung dicetak.",
        quickCheck: {
          question:
            "Pada kode `x = 10` di atas, apa output-nya jika kata `continue` diganti menjadi `break`?",
          answer:
            "`8 6 `. Begitu `x` berubah dari `6` menjadi `4`, kondisi `x == 4` bernilai `True` dan `break` langsung menghentikan seluruh loop, sehingga `2` dan `0` tidak pernah diproses.",
        },
      },
      {
        heading: "4. Rahasia while-else & for-else di Python (Plus Cek Prima)",
        paragraphs: [
          "Kalau kamu pernah belajar C atau Java, melihat `else:` menempel langsung di bawah `while` atau `for` mungkin terlihat seperti salah ketik. Padahal di Python, **`while-else` dan `for-else` adalah 100% sintaks yang valid!** Soal UAS sangat suka memanfaatkan ketidaktahuan ini dengan menaruh opsi jebakan 'SyntaxError'.",
          "Lalu kapan blok `else:` pada sebuah loop dijalankan? Aturannya sangat spesifik: blok `else` dijalankan **HANYA JIKA loop berakhir secara normal** (kondisi `while` menjadi `False` atau `for` selesai menghabiskan seluruh elemen) dan **TIDAK pernah berhenti karena `break`**. Sebaliknya, begitu `break` tereksekusi sekali saja, blok `else` langsung dilewati.",
          "Kegunaan paling terkenal dari `for-else` — yang juga menjadi soal langganan UAS — adalah mengecek bilangan prima dengan nested loop. Inner loop mencoba membagi `i` dengan semua `j` dari `2` sampai `i - 1`. Jika ditemukan satu pembagi (`i % j == 0`), langsung `break` (bukan prima, lewati `else`). Jika inner loop selesai tanpa pernah menemukan pembagi (tidak kena `break`), blok `else` jalan dan mencetak `i`!",
        ],
        analogy: {
          title: "Analogi Satpam Keliling Mengecek Pintu",
          text: "Bayangkan satpam memeriksa semua pintu satu per satu (`for`). Begitu menemukan satu pintu yang tidak terkunci, ia langsung membunyikan alarm dan berhenti keliling (`break`). Blok `else` ibarat laporan 'Semua pintu aman!' yang hanya ditulis kalau satpam selesai keliling sampai pintu terakhir tanpa pernah membunyikan alarm (`no break`).",
        },
        code: `# Contoh 1: while-else (selesai normal tanpa break -> else jalan)
n = 2
while n > 0:
    print(n, end=" ")
    n -= 1
else:
    print("Selesai!")

# Contoh 2: nested for-else (pola UAS - cek bilangan prima)
for i in range(1, 8):
    for j in range(2, i):
        if i % j == 0:
            break          # Punya pembagi -> keluar & SKIP else!
    else:
        print(i, end=" ")  # Jalan kalau inner loop selesai tanpa break`,
        codeCaption:
          "Baik `while-else` maupun `for-else` 100% valid di Python. Perhatikan hasil khusus untuk `i = 1` dan `i = 2`!",
        output: `2 1 Selesai!
1 2 3 5 7 `,
        traceTable: {
          headers: ["Nilai i", "list(range(2, i))", "Ada i % j == 0 ?", "Kena break?", "else Jalan / Output"],
          rows: [
            ["1", "[] (kosong)", "Tidak (0 iterasi)", "Tidak", "Ya -> cetak 1"],
            ["2", "[] (kosong)", "Tidak (0 iterasi)", "Tidak", "Ya -> cetak 2"],
            ["3", "[2]", "3 % 2 = 1 (Tidak)", "Tidak", "Ya -> cetak 3"],
            ["4", "[2, 3]", "4 % 2 = 0 (Ya!)", "Ya (j=2)", "Tidak (skip)"],
            ["5", "[2, 3, 4]", "Tidak ada", "Tidak", "Ya -> cetak 5"],
            ["6", "[2, 3, 4, 5]", "6 % 2 = 0 (Ya!)", "Ya (j=2)", "Tidak (skip)"],
            ["7", "[2, 3, 4, 5, 6]", "Tidak ada", "Tidak", "Ya -> cetak 7"],
          ],
        },
        wrongVsRight: {
          wrong: `# Salah paham 1: mengira for-else itu SyntaxError
# Salah paham 2: mengira else hanya jalan kalau range() kosong
# Padahal pada i = 3, 5, 7 range() tidak kosong dan else tetap jalan!`,
          right: `# Ingat kata kuncinya: else pada loop berarti "NO BREAK"
# Jalan jika loop selesai normal (termasuk 0 iterasi) tanpa break`,
          why: "Cara paling gampang mengingat `for-else` / `while-else` adalah membacanya sebagai `if no break:`. Selama `break` tidak pernah tersentuh, blok `else` pasti dieksekusi.",
        },
        trap: "Lihat baris `i = 1` pada trace table! Untuk `i = 1`, `range(2, 1)` kosong (0 iterasi). Karena inner loop selesai normal tanpa pernah kena `break`, blok `else` TETAP jalan dan mencetak `1` (padahal secara matematika 1 bukan prima). Jangan sampai lupa menulis `1` saat menebak output kode ini!",
        quickCheck: {
          question:
            "Pada contoh kedua di atas, bagaimana cara paling simpel memperbaiki `range` outer loop agar angka `1` tidak ikut tercetak, sehingga hanya mencetak bilangan prima `2 3 5 7`?",
          answer:
            "Ubah `range(1, 8)` menjadi `range(2, 8)`. Dengan mulai dari `2`, nilai `1` tidak pernah diperiksa sehingga output menjadi `2 3 5 7 `.",
        },
      },
      {
        heading: "5. Nested Loops: Outer-Inner, Total Iterasi, & Pola Bintang",
        paragraphs: [
          "Nested loop adalah perulangan di dalam perulangan (*outer loop* di luar, *inner loop* di dalam). Prinsip kerjanya selalu satu: untuk setiap **satu** langkah *outer loop*, *inner loop* harus menyelesaikan **seluruh** putarannya dari awal sampai habis, baru *outer loop* boleh maju ke nilai berikutnya.",
          "Di UAS, ada dua variasi soal nested loop yang paling sering keluar. Pertama, menghitung berapa kali sebuah perintah di dalam inner loop dieksekusi. Kalau batas inner loop konstan (misal outer `3` kali, inner `4` kali), totalnya tinggal dikalikan (`3 × 4 = 12`). Tapi kalau batas inner loop bergantung pada variabel outer (`for j in range(i)`), totalnya adalah penjumlahan bertingkat (`1 + 2 + 3 + ...`).",
          "Variasi kedua adalah mencetak pola karakter seperti segitiga bintang. Di Python, mencetak pola segitiga rata kiri bisa sangat ringkas dengan replikasi string `\"*\" * i` di dalam satu loop, atau menggunakan nested loop dengan `print(\"*\", end=\"\")` di inner loop lalu `print()` kosong di outer loop untuk berpindah baris.",
        ],
        analogy: {
          title: "Analogi Jarum Jam & Jarum Menit",
          text: "Jarum jam adalah *outer loop*, sedangkan jarum menit adalah *inner loop*. Sebelum jarum jam bergeser satu angka (dari jam 1 ke jam 2), jarum menit harus berputar penuh 60 kali dari menit 0 sampai 59 terlebih dahulu.",
        },
        code: `# 1) Menghitung total iterasi saat inner bergantung pada outer
count = 0
for i in range(1, 5):       # i = 1, 2, 3, 4
    for j in range(i):      # j jalan 1x, lalu 2x, 3x, 4x
        count += 1
print("Total iterasi:", count)

# 2) Pola segitiga bintang rata kiri (pola UAS)
for i in range(1, 5):
    print("*" * i)`,
        codeCaption:
          "Nested loop dengan batas dinamis `range(i)` menghasilkan total iterasi segitiga (`1+2+3+4 = 10`).",
        output: `Total iterasi: 10
*
**
***
****`,
        traceTable: {
          headers: ["Outer i", "Nilai j di range(i)", "Jumlah Iterasi Inner", "count Akumulatif", '"*" * i'],
          rows: [
            ["1", "0", "1", "1", "*"],
            ["2", "0, 1", "2", "3", "**"],
            ["3", "0, 1, 2", "3", "6", "***"],
            ["4", "0, 1, 2, 3", "4", "10", "****"],
          ],
        },
        wrongVsRight: {
          wrong: `for i in range(1, 4):
    for j in range(i):
        print("*", end="")
        print()   # SALAH! Pindah baris di dalam inner loop -> bintang turun semua`,
          right: `for i in range(1, 4):
    for j in range(i):
        print("*", end="")
    print()       # BENAR! Pindah baris setelah 1 baris inner selesai`,
          why: "Perintah `print()` kosong untuk berpindah baris harus berada di level *outer loop* (sejajar dengan `for j`), bukan di dalam *inner loop*.",
        },
        trap: "Hati-hati saat melihat `for i in range(1, 5): for j in range(i):` — jangan langsung menebak `4 * 4 = 16`! Karena `range(i)` berubah-ubah mengikuti `i`, totalnya adalah `1 + 2 + 3 + 4 = 10`.",
        quickCheck: {
          question:
            'Berapa kali kata `"Halo"` tercetak oleh kode `for i in range(1, 4): for j in range(2): print("Halo")`?',
          answer:
            "`6` kali. Outer loop berjalan 3 kali (`i = 1, 2, 3`), dan di setiap nilai `i`, inner loop berjalan tetap sebanyak 2 kali (`j = 0, 1`), sehingga totalnya `3 × 2 = 6`.",
        },
      },
      {
        heading: "6. Deret Aritmatika & Pola Akumulator di Soal UAS (mystery(n))",
        paragraphs: [
          "Tipe soal terakhir yang hampir pasti kamu temui di UAS adalah melacak fungsi pendek bernama misterius — seperti `mystery(n)` atau `hitung(n)` — yang di dalamnya berisi pola **akumulator** (mengumpulkan hasil secara bertahap) atau pembangkitan **deret aritmatika**.",
          "Setiap pola akumulator yang sehat selalu punya tiga bagian wajib: (1) inisialisasi variabel penampung SEBELUM loop dimulai (`total = 0` untuk penjumlahan, atau `hasil = 1` untuk perkalian), (2) pembaruan nilai di dalam loop (`total += ...` atau `total -= ...`), dan (3) mencetak atau mengembalikan (`return`) hasilnya SETELAH loop selesai.",
          "Sementara itu, untuk soal deret aritmatika dengan suku pertama `a`, beda tetap `d`, dan banyak suku `n`, rumus suku ke-`i` (dengan `i` mulai dari `0` sampai `n - 1`) cukup ditulis `a + i * d` di dalam `for i in range(n):`. Dengan membuat trace table sederhana, kamu tidak perlu menebak-nebak pola rumusnya secara abstrak.",
        ],
        analogy: {
          title: "Analogi Celengan Harian",
          text: "Variabel akumulator (`total = 0`) adalah celengan kosong yang kamu siapkan sebelum mulai menabung. Setiap hari (`for`), kamu memasukkan atau mengambil koin sesuai aturan. Kalau `total = 0` tidak sengaja ditaruh di dalam loop, artinya kamu mengosongkan celenganmu setiap pagi!",
        },
        code: `# 1) Pola UAS: fungsi mystery(n) dengan akumulator berselang-seling
def mystery(n):
    total = 0
    for i in range(1, n + 1):   # i = 1, 2, 3, ..., n
        if i % 2 == 1:          # ganjil -> tambah
            total += i
        else:                   # genap -> kurang
            total -= i
    return total

print("mystery(5) =", mystery(5))

# 2) Pola deret aritmatika: suku awal a=4, beda d=3, sebanyak n=5 suku
a, d, n = 4, 3, 5
for i in range(n):
    print(a + i * d, end=" ")`,
        codeCaption:
          "Pola akumulator berselang-seling `mystery(n)` dan deret aritmatika `a + i * d`.",
        output: `mystery(5) = 3
4 7 10 13 16 `,
        traceTable: {
          headers: ["Nilai i", "i % 2 == 1 (Ganjil?)", "Operasi", "total Baru"],
          rows: [
            ["Awal", "-", "total = 0", "0"],
            ["1", "Ya", "0 + 1", "1"],
            ["2", "Tidak", "1 - 2", "-1"],
            ["3", "Ya", "-1 + 3", "2"],
            ["4", "Tidak", "2 - 4", "-2"],
            ["5", "Ya", "-2 + 5", "3"],
          ],
        },
        wrongVsRight: {
          wrong: `def mystery(n):
    total = 0
    for i in range(1, n + 1):
        total += i
        return total    # SALAH! Return di dalam loop -> langsung keluar di i = 1!`,
          right: `def mystery(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total        # BENAR! Sejajar dengan 'for' -> tunggu loop selesai`,
          why: "Jika `return total` diindentasi masuk ke dalam badan `for`, fungsi akan langsung berhenti dan mengembalikan nilai pada iterasi pertama saja (`i = 1`).",
        },
        trap: "Pada soal `mystery(n)`, selalu cek dua hal pertama kali: (1) apakah `range(1, n)` atau `range(1, n + 1)` (apakah `n` ikut?), dan (2) apakah `return total` sejajar dengan `for` atau justru terjebak di dalam loop!",
        quickCheck: {
          question:
            "Dengan fungsi `mystery(n)` pada contoh kode di atas, berapa hasil yang dikembalikan oleh `mystery(6)`?",
          answer:
            "`-3`. Karena sampai `i = 5` nilai `total` adalah `3`, dan pada iterasi `i = 6` (genap) dilakukan `total -= 6`, sehingga `3 - 6 = -3`.",
        },
      },
    ],
    cheatSheet: [
      {
        term: "range(start, stop, step)",
        detail: "`stop` selalu eksklusif, `step` negatif untuk mundur, dan SEMUA argumen wajib `int` (float -> `TypeError`).",
      },
      {
        term: "Sentinel Loop (-1)",
        detail: "Selalu cek `if angka == -1: break` SEBELUM menambahkan ke akumulator `total`.",
      },
      {
        term: "break vs continue",
        detail: "`break` menghentikan loop terdalam total; `continue` hanya melewati sisa iterasi saat ini.",
      },
      {
        term: "Posisi Update di while",
        detail: "Cek apakah `x -= 2` ada sebelum/sesudah `print()` dan pastikan tidak terlewati `continue`.",
      },
      {
        term: "while-else & for-else",
        detail: "100% valid syntax! Blok `else` jalan hanya jika loop selesai normal tanpa pernah kena `break`.",
      },
      {
        term: "Nested Loop & Pola",
        detail: "Inner loop jalan penuh per 1 langkah outer; `range(i)` menghasilkan total segitiga `1+2+...+n`.",
      },
      {
        term: "Akumulator & mystery(n)",
        detail: "Inisialisasi sebelum loop (`total = 0`), update di dalam loop, `return` sejajar dengan `for`.",
      },
    ],
  },
];
