import { LearningModule } from "@/types/quiz";

export const PART1_MODULES: LearningModule[] = [
  {
    id: "flowchart",
    issueNumber: "01",
    title: "Algoritma, Flowchart & Pseudocode",
    subtitle: "Cara berpikir algoritmik, simbol standar, tracing loop, bug flowchart, & Bubble Sort",
    examWeight: "~10% UAS",
    accentTag: "ALGORITHMS",
    readingMinutes: 11,
    summary:
      "Soal flowchart dan pseudocode di UAS jarang menguji hafalan definisi semata, tetapi menguji ketelitianmu membaca alur program langkah demi langkah. Kuasai arti tiap simbol, biasakan membuat tabel trace di kertas coretan, dan latih mata untuk mendeteksi infinite loop serta hasil pass pertama Bubble Sort.",
    introParagraphs: [
      "Banyak mahasiswa mengira materi algoritma dan flowchart itu cuma pengantar awal semester yang tidak sepenting ngoding Python. Padahal di UAS Berkom, soal-soal dari bab ini justru termasuk lumbung poin paling stabil—asalkan kamu tahu cara membacanya dengan teliti dan tidak terjebak menebak-nebak di kepala.",
      "Di bab ini, kita akan membangun cara pandang seperti komputer saat mengeksekusi instruksi: mulai dari memahami kenapa urutan langkah itu krusial, mengenal setiap bentuk simbol flowchart beserta aturan garis panahnya, menelusuri percabangan bertingkat dan perulangan pakai tabel coretan, sampai membedah pseudocode Bubble Sort yang sering muncul di ujian.",
    ],
    sections: [
      {
        heading: "1. Cara Berpikir Algoritmik & Membaca Alur Program",
        paragraphs: [
          "Bayangkan kamu harus menjelaskan cara membuat mi instan ke seseorang yang sama sekali belum pernah melihat dapur. Kamu tidak bisa cuma bilang 'masak mi seperti biasa'—kamu harus merinci langkahnya satu per satu dengan urutan yang pasti: tuang air ke panci, nyalakan kompor, tunggu mendidih, masukkan mi, tunggu 3 menit, tiriskan, lalu campur bumbu. Itulah esensi algoritma: serangkaian langkah logis, terurut, tidak ambigu, dan pasti berhenti untuk menyelesaikan suatu masalah.",
          "Komputer itu sangat cepat, tetapi juga sangat literal. Ia tidak bisa 'mengira-ngira' maksudmu kalau urutannya tertukar. Kalau kamu menaruh instruksi 'campur bumbu di piring' sebelum 'tiriskan mi' atau lupa mematikan kompor, hasilnya bisa berantakan. Dalam pemrograman, kita memodelkan alur pikiran ini lewat tiga struktur kendali dasar: sekuensial (berurutan dari atas ke bawah), percabangan (memilih jalur berdasarkan kondisi), dan perulangan (mengulang blok langkah selama syarat tertentu masih terpenuhi).",
          "Sebelum menulis kode Python, programmer biasanya menuangkan algoritma ke dalam dua bentuk netral-bahasa: flowchart (diagram alir berbentuk simbol dan panah) atau pseudocode (tulisan terstruktur mirip kode yang mudah dibaca manusia). Di UAS, kedua bentuk ini dipakai untuk menguji apakah kamu benar-benar paham logika program, bukan sekadar menghafal sintaks Python.",
        ],
        analogy: {
          title: "Analogi: Resep Masakan vs GPS Navigasi",
          text: "Algoritma itu seperti kombinasi resep masakan dan petunjuk GPS. Setiap instruksi harus jelas ('belok kanan setelah 200 meter', bukan 'belok nanti kalau sudah dekat'), punya kondisi keputusan ('kalau jalan macet, ambil rute alternatif'), dan punya titik selesai yang pasti ('Anda telah tiba di tujuan').",
        },
        code: `# Contoh perbedaan urutan langkah (sekuensial) yang mengubah hasil akhir:
# Versi A: hitung dulu, baru ubah nilai
x = 5
y = x * 2      # y menjadi 10
x = x + 3      # x menjadi 8, tapi y TETAP 10!
print("Versi A:", x, y)

# Versi B: ubah nilai dulu, baru hitung
x = 5
x = x + 3      # x menjadi 8
y = x * 2      # y menjadi 16
print("Versi B:", x, y)`,
        codeCaption: "Urutan eksekusi baris per baris menentukan nilai akhir variabel—komputer tidak mundur untuk menghitung ulang baris sebelumnya.",
        output: `Versi A: 8 10
Versi B: 8 16`,
        wrongVsRight: {
          wrong: "Membaca flowchart atau pseudocode sekilas dari bawah ke atas, lalu menebak hasil akhirnya berdasarkan 'perasaan' tujuannya.",
          right: "Menjadi 'CPU manusia': mulai tepat dari START, ikuti panah satu per satu, dan catat setiap perubahan variabel di kertas coretan.",
          why: "Soal UAS sering sengaja menyisipkan jebakan kecil (seperti urutan baris tertukar atau tanda < vs <=) sehingga programnya tidak selalu melakukan hal yang 'seharusnya' kamu bayangkan.",
        },
        quickCheck: {
          question: "Jika sebuah algoritma punya langkah: (1) a = 4, (2) b = a + 2, (3) a = 10, (4) cetak b. Berapa nilai yang tercetak?",
          answer: "6. Saat langkah (2) dijalankan, nilai a masih 4 sehingga b = 6. Mengubah a menjadi 10 di langkah (3) tidak otomatis mengubah b karena komputer mengeksekusi instruksi secara berurutan.",
        },
        trap: "Jangan terkecoh dengan nama variabel atau judul soal! Selalu percayai alur panah dan urutan baris yang tertulis, bukan asumsi pribadi.",
      },
      {
        heading: "2. Semua Simbol Flowchart & Aturan Garis Alir",
        paragraphs: [
          "Flowchart punya bahasa visual yang terstandar supaya siapa pun yang membacanya punya penafsiran yang sama. Setiap bangun datar mewakili jenis aktivitas yang berbeda, dan masing-masing punya aturan ketat tentang berapa banyak garis alir (flow line / panah) yang masuk dan keluar. Di soal UAS, aturan simbol dan jumlah panah ini sering ditanyakan secara langsung.",
          "Ada empat simbol utama yang wajib kamu kuasai luar kepala. Pertama, Oval (Terminator) dipakai khusus untuk menandai titik mulai (START) dan titik selesai (END). START tidak punya garis masuk dan tepat punya 1 garis keluar; sebaliknya, END punya 1 garis masuk (atau gabungan panah yang menuju satu titik masuk) dan 0 garis keluar. Kedua, Persegi Panjang (Process) digunakan untuk segala aktivitas pemrosesan internal komputer, termasuk inisialisasi variabel seperti `Total = 0`, perhitungan aritmatika, atau memperbarui counter `i = i + 1`. Simbol ini selalu punya 1 garis masuk dan 1 garis keluar.",
          "Ketiga, Jajar Genjang (Input/Output) dipakai khusus ketika program berinteraksi dengan dunia luar—baik membaca masukan dari pengguna (`INPUT N`, `READ x`) maupun menampilkan hasil ke layar (`PRINT X`, `OUTPUT hasil`). Seperti Process, simbol ini punya 1 garis masuk dan 1 garis keluar. Keempat, Belah Ketupat (Decision) adalah simbol percabangan atau pengecekan syarat (`i <= N ?`, `IMT > 27 ?`). Ciri khasnya adalah 1 garis masuk dan tepat 2 garis keluar berlabel YES/True dan NO/False. Selain itu, ada Lingkaran Kecil (On-page Connector) untuk menyambung garis alir di halaman yang sama agar diagram tidak semrawut.",
        ],
        analogy: {
          title: "Analogi: Rambu Lalu Lintas di Jalan Raya",
          text: "Bentuk rambu lalu lintas dibuat berbeda (bulat, segitiga, segi delapan) agar pengemudi bisa mengenali jenis pesannya dalam sekejap bahkan sebelum membaca tulisannya. Flowchart bekerja sama persis: begitu melihat belah ketupat, otakmu langsung tahu 'oh, ini persimpangan dua arah (YES/NO)'.",
        },
        code: `# Peta lengkap simbol flowchart & aturan garis alir (flow line):
[ Oval / Terminator ]  -> START atau END
                          START : 0 garis masuk, 1 garis keluar
                          END   : 1 garis masuk, 0 garis keluar

[ Persegi Panjang ]    -> Process (assignment & perhitungan internal)
                          Contoh: Total = 0, IMT = W / (H * H), i = i + 1
                          Aturan: 1 garis masuk, 1 garis keluar

[ Jajar Genjang ]      -> Input / Output (interaksi dengan user/layar)
                          Contoh: INPUT N, READ Weight, PRINT Total
                          Aturan: 1 garis masuk, 1 garis keluar

[ Belah Ketupat ]      -> Decision / Kondisi (ekspresi Boolean)
                          Contoh: i <= N ?, IMT > 27 ?
                          Aturan: 1 garis masuk, 2 garis keluar (YES & NO)

[ Lingkaran Kecil ]    -> Connector (penghubung alur di halaman yang sama)`,
        codeCaption: "Hafalkan pasangan bentuk bangun datar, fungsi, dan jumlah panah masuk/keluarnya.",
        wrongVsRight: {
          wrong: "Memakai Jajar Genjang (Input/Output) untuk langkah inisialisasi seperti `Total = 0` atau `i = 1`.",
          right: "Memakai Persegi Panjang (Process) untuk `Total = 0` dan `i = 1`, sedangkan Jajar Genjang khusus untuk `INPUT N` atau `PRINT Total`.",
          why: "Nilai `0` pada `Total = 0` ditetapkan langsung oleh program di memori, bukan diketik oleh pengguna lewat keyboard. Karena itu, inisialisasi selalu termasuk Process.",
        },
        quickCheck: {
          question: "Pada flowchart untuk menghitung rata-rata nilai, langkah `jumlah = 0` harus digambar dengan simbol apa, dan berapa garis masuk serta garis keluarnya?",
          answer: "Persegi Panjang (Process), dengan 1 garis masuk dan 1 garis keluar. Karena `jumlah = 0` adalah inisialisasi variabel di dalam memori, bukan input dari pengguna.",
        },
        trap: "Jebakan klasik UAS: soal menanyakan simbol untuk `Total = 0` dan menyelipkan pilihan 'Jajar Genjang (Input)'. Ingat, kalau tidak ada kata INPUT/READ/PRINT/OUTPUT, itu hampir pasti Process (Persegi Panjang)!",
      },
      {
        heading: "3. Membaca Percabangan Bertingkat (Studi Kasus BMI / IMT)",
        paragraphs: [
          "Ketika program harus memilih lebih dari dua kemungkinan—misalnya mengelompokkan Indeks Massa Tubuh (IMT / BMI) menjadi Obesity, Overweight, Ideal, atau Underweight—kita menyusun beberapa simbol Decision secara berantai. Cara kerjanya persis seperti struktur `if / elif / else` di Python: setiap kondisi diperiksa berurutan dari atas ke bawah.",
          "Aturan emas membaca percabangan bertingkat adalah memahami sifat eksklusifnya. Begitu satu belah ketupat menghasilkan cabang YES, program langsung masuk ke aksi di cabang tersebut (misalnya mencetak 'Overweight'), lalu garis panahnya melompat keluar menuju END tanpa pernah memeriksa belah ketupat di bawahnya lagi. Sebaliknya, belah ketupat berikutnya hanya akan dicapai jika seluruh kondisi di atasnya bernilai NO.",
          "Saat mengerjakan soal UAS yang memintamu memilih flowchart percabangan yang benar dari empat gambar, jangan cuma membaca teks kondisinya. Periksa tiga detail teknis: (1) apakah rumus perhitungan sudah ditaruh sebelum Decision pertama, (2) apakah label YES dan NO tidak tertukar di salah satu cabang, dan (3) apakah semua cabang output akhirnya menyatu menuju simbol END tanpa ada cabang yang 'menggantung' atau malah masuk ke kategori lain.",
        ],
        analogy: {
          title: "Analogi: Mesin Penyortir Koin Bertingkat",
          text: "Percabangan bertingkat bekerja seperti saringan koin dari lubang terbesar ke terkecil. Begitu sebuah koin masuk ke lubang pertama yang cocok, ia langsung jatuh ke wadahnya dan tidak ikut turun ke saringan berikutnya.",
        },
        code: `# Representasi alur flowchart hitung IMT (pola soal UAS):
START
  -> INPUT(Height), INPUT(Weight)
  -> IMT = Weight / (Height * Height)
  -> Decision 1: IMT > 27 ?
       YES -> PRINT("Obesity")     -> END
       NO  -> Decision 2: 27 >= IMT > 25 ?
                YES -> PRINT("Overweight") -> END
                NO  -> Decision 3: 25 >= IMT >= 18.5 ?
                         YES -> PRINT("Ideal")       -> END
                         NO  -> PRINT("Underweight") -> END`,
        codeCaption: "Setiap cabang YES langsung menuju aksi cetak lalu END; cabang NO meneruskan pengecekan ke Decision berikutnya.",
        traceTable: {
          headers: ["Kasus Uji", "Height (m)", "Weight (kg)", "Nilai IMT", "Decision 1 (>27)", "Decision 2 (25<IMT<=27)", "Output"],
          rows: [
            ["Kasus A", "1.70", "85", "29.41", "YES", "(dilewati)", "Obesity"],
            ["Kasus B", "1.70", "75", "25.95", "NO", "YES", "Overweight"],
            ["Kasus C", "1.70", "65", "22.49", "NO", "NO -> Dec 3 YES", "Ideal"],
            ["Kasus D", "1.70", "50", "17.30", "NO", "NO -> Dec 3 NO", "Underweight"],
          ],
        },
        wrongVsRight: {
          wrong: "Mengira semua Decision pasti dicek satu per satu, atau lupa memeriksa apakah panah setelah `PRINT('Obesity')` langsung ke END.",
          right: "Menguji minimal satu nilai batas (seperti IMT = 25 atau IMT = 27) dan menelusuri panahnya sampai benar-benar berhenti di END.",
          why: "Di soal pilihan ganda gambar flowchart, opsi pengecoh sering terlihat benar sekilas tetapi salah menukar label YES/NO atau salah menyambungkan panah keluar dari salah satu kotak PRINT.",
        },
        quickCheck: {
          question: "Dengan aturan flowchart IMT di atas, apa output jika `Weight = 75` dan `Height = 1.732` (sehingga `IMT ≈ 25.00`)?",
          answer: "Ideal. Karena `25.00 > 27` bernilai NO, lalu `27 >= 25.00 > 25` juga bernilai NO (batas 25 eksklusif di Decision 2), baru di Decision 3 kondisi `25 >= 25.00 >= 18.5` bernilai YES.",
        },
        trap: "Selalu cek tanda ketidaksamaan di nilai batas (`>` vs `>=`) serta pastikan label YES/NO tidak tertukar. Satu label terbalik membuat seluruh kategori bergeser!",
      },
      {
        heading: "4. Tracing Loop Flowchart & Mendeteksi Bug Infinite Loop",
        paragraphs: [
          "Ciri khas perulangan (loop) pada flowchart sangat gampang dikenali: ada garis panah yang memutar balik ke atas menuju simbol Decision yang sudah dilewati sebelumnya. Di UAS, ada dua tipe soal loop flowchart yang hampir selalu keluar: meminta output akhir untuk input tertentu, dan meminta menemukan kesalahan logika (bug) pada flowchart.",
          "Untuk soal mencari output, jangan pernah melakukannya di awang-awang! Buat tabel trace kecil di kertas coretan dengan kolom: Iterasi, Nilai Counter, Cek Kondisi (YES/NO), Aksi/Akumulasi, dan Update Counter. Ketelitianmu diuji pada dua hal: nilai awal sebelum masuk loop, dan kapan tepatnya counter diperbarui—apakah sebelum atau sesudah operasi hitung. Perbedaan satu iterasi saja (misalnya `i <= N` vs `i < N`) sudah cukup membuat jawaban meleset jauh.",
          "Sementara itu, untuk soal mencari bug pada flowchart, ada tiga tersangka utama yang wajib langsung kamu cek. Pertama, lupa inisialisasi variabel sebelum loop. Kedua, panah loop balik terlalu tinggi sampai mengenai kotak inisialisasi (akibatnya variabel terus di-reset ke nilai awal). Ketiga—dan paling sering muncul di UAS—lupa memperbarui variabel counter (misalnya lupa menulis `i = i + 1` pada outer loop segitiga angka), sehingga kondisi Decision akan selalu YES dan program terjebak dalam infinite loop (perulangan tak berujung).",
        ],
        analogy: {
          title: "Analogi: Lari Keliling Lapangan Tanpa Menghitung Putaran",
          text: "Bayangkan pelatih menyuruhmu berhenti setelah 5 putaran, tetapi kamu lupa menambah hitungan putaran setiap kali melewati garis start. Di kepalamu hitungan tetap 1, dan karena 1 <= 5 selalu benar, kamu bakal berlari selamanya. Itulah infinite loop!",
        },
        code: `# Contoh 1 (Tracing UAS): Akumulasi kuadrat bilangan ganjil dengan N = 5
# START -> INPUT(N) -> X = 0, i = 1
# Loop: cek i <= N ?
#   YES -> X = X + (i * i) -> i = i + 2 -> balik ke cek i <= N
#   NO  -> PRINT(X) -> END

# Contoh 2 (Bug Klasik UAS): Nested loop segitiga angka yang infinite loop
n = 5
i = 1
while i <= n:          # Outer loop
    j = 1
    while j <= i:      # Inner loop
        print(j, end=" ")
        j = j + 1      # Inner counter ada, jadi inner loop berhenti
    print()            # Pindah baris
    # BUG! Tidak ada i = i + 1 sebelum panah kembali ke i <= n!`,
        codeCaption: "Bandingkan loop yang sehat (counter `i` naik +2 tiap iterasi) vs bug nested loop tanpa update outer counter `i`.",
        output: `35`,
        traceTable: {
          headers: ["Iterasi", "i (awal)", "Cek i <= 5", "Update X = X + i*i", "Update i = i + 2", "Status"],
          rows: [
            ["Awal", "1", "-", "X = 0", "-", "Masuk loop"],
            ["Iterasi 1", "1", "1 <= 5 (YES)", "X = 0 + 1*1 = 1", "i = 1 + 2 = 3", "Balik ke Decision"],
            ["Iterasi 2", "3", "3 <= 5 (YES)", "X = 1 + 3*3 = 10", "i = 3 + 2 = 5", "Balik ke Decision"],
            ["Iterasi 3", "5", "5 <= 5 (YES)", "X = 10 + 5*5 = 35", "i = 5 + 2 = 7", "Balik ke Decision"],
            ["Iterasi 4", "7", "7 <= 5 (NO)", "(tidak jalan)", "-", "Keluar -> PRINT 35"],
          ],
        },
        wrongVsRight: {
          wrong: "Berhenti menghitung saat `i = 5` karena mengira `i <= 5` sudah tidak ikut, atau langsung menebak `1 + 2 + 3 + 4 + 5`.",
          right: "Menulis tabel trace baris demi baris sampai kondisi Decision benar-benar menghasilkan NO (`7 <= 5 -> NO`).",
          why: "Dengan tabel trace, kamu langsung melihat bahwa `i` melompat +2 (hanya bilangan ganjil 1, 3, 5) dan angka 5 tetap ikut karena tandanya `<=` (inklusif).",
        },
        quickCheck: {
          question: "Pada flowchart akumulasi kuadrat ganjil di atas, berapa outputnya jika input diubah menjadi `N = 6`? Dan bagaimana jika kondisinya diganti menjadi `i < 5` untuk `N = 5`?",
          answer: "Untuk `N = 6`, outputnya tetap `35` karena setelah `i = 5`, nilai `i` meloncat ke `7` dan `7 <= 6` bernilai NO. Sedangkan jika kondisinya `i < 5` dengan `N = 5`, angka 5 tidak ikut sehingga outputnya hanya `1*1 + 3*3 = 10`.",
        },
        trap: "Pada soal flowchart nested loop (loop di dalam loop), cek counter KEDUA loop! Sering kali inner loop (`j`) sudah punya `j = j + 1`, tapi outer loop (`i`) sengaja tidak diberi `i = i + 1` supaya terjadi infinite loop.",
      },
      {
        heading: "5. Membaca Pseudocode: Deret & Bubble Sort Pass Pertama",
        paragraphs: [
          "Selain flowchart, UAS Berkom juga menguji kemampuan membaca pseudocode—khususnya pseudocode deret angka dan algoritma pengurutan klasik seperti Bubble Sort. Kamu tidak perlu panik melihat gaya penulisan pseudocode yang sedikit berbeda dari Python (misalnya memakai `FOR i <- 0 TO n-2`, `SWAP`, atau `ENDFOR`); fokus saja pada makna logikanya.",
          "Cara kerja Bubble Sort sebenarnya sangat intuitif. Bayangkan gelembung udara yang paling besar di dalam air perlahan naik ke permukaan. Dalam satu kali penyisiran dari kiri ke kanan (disebut satu *pass*, yaitu satu iterasi penuh dari outer loop `i`), program membandingkan setiap pasang elemen yang bersebelahan: `A[j]` dan `A[j+1]`. Jika elemen kiri lebih besar daripada elemen kanan (`A[j] > A[j+1]`), keduanya langsung ditukar (swap). Jika tidak, biarkan saja lalu geser ke pasangan berikutnya.",
          "Di soal UAS, pertanyaan paling legendaris bukanlah 'apa hasil akhir setelah semuanya terurut?', melainkan: 'Bagaimana isi array TEPAT setelah iterasi outer loop pertama (`i = 0`) selesai?' Ada satu trik cek cepat yang sangat membantu: setelah pass pertama selesai, elemen TERBESAR di seluruh array dijamin sudah terdorong sampai ke indeks paling kanan!",
        ],
        analogy: {
          title: "Analogi: Mengurutkan Barisan Tinggi Badan dari Kiri ke Kanan",
          text: "Kamu berjalan dari orang paling kiri ke kanan sambil membandingkan dua orang yang berdiri bersebelahan. Setiap kali orang di sebelah kiri lebih tinggi, kamu menyuruh mereka bertukar posisi. Begitu kamu sampai di ujung kanan, orang paling tinggi di seluruh barisan pasti sudah berdiri di posisi paling ujung!",
        },
        code: `# Pseudocode Bubble Sort (urutan menaik / ascending):
A = [64, 34, 25, 12, 22]
n = 5   # panjang array

# FOR i = 0 TO n - 2:
#     FOR j = 0 TO n - 2 - i:
#         IF A[j] > A[j + 1] THEN
#             SWAP A[j] AND A[j + 1]

# Untuk pass pertama (i = 0), j berjalan dari 0 sampai 3 (4 perbandingan).
# Hasil setelah i = 0 selesai:
# [34, 25, 12, 22, 64]`,
        codeCaption: "Pada pass pertama (`i = 0`), elemen `64` dibandingkan berurutan dengan tetangganya dan terus bergeser hingga posisi paling kanan.",
        output: `[34, 25, 12, 22, 64]`,
        traceTable: {
          headers: ["Langkah (i = 0)", "Pasangan Dibandingkan", "A[j] > A[j+1]?", "Aksi", "Isi Array A Setelah Langkah"],
          rows: [
            ["Awal", "-", "-", "-", "[64, 34, 25, 12, 22]"],
            ["j = 0", "A[0]=64 vs A[1]=34", "64 > 34 (Ya)", "SWAP", "[34, 64, 25, 12, 22]"],
            ["j = 1", "A[1]=64 vs A[2]=25", "64 > 25 (Ya)", "SWAP", "[34, 25, 64, 12, 22]"],
            ["j = 2", "A[2]=64 vs A[3]=12", "64 > 12 (Ya)", "SWAP", "[34, 25, 12, 64, 22]"],
            ["j = 3", "A[3]=64 vs A[4]=22", "64 > 22 (Ya)", "SWAP", "[34, 25, 12, 22, 64]"],
          ],
        },
        wrongVsRight: {
          wrong: "Langsung memilih opsi `[12, 22, 25, 34, 64]` karena melihat kata 'Bubble Sort' tanpa membaca bahwa soal hanya meminta hasil pass pertama (`i = 0`).",
          right: "Menjalankan inner loop `j` tepat satu putaran penuh untuk `i = 0` saja, lalu memverifikasi bahwa elemen terbesar sudah berada di posisi paling kanan.",
          why: "Pilihan array yang sudah terurut sempurna hampir selalu ditaruh sebagai pengecoh nomor satu di soal Bubble Sort UAS.",
        },
        quickCheck: {
          question: "Melanjutkan array hasil pass pertama `[34, 25, 12, 22, 64]`, bagaimana isi array tepat setelah pass kedua (`i = 1`) selesai?",
          answer: "`[25, 12, 22, 34, 64]`. Pada `i = 1`, `j` berjalan dari 0 sampai 2: `34` bertukar dengan `25`, lalu `12`, lalu `22`, sehingga elemen terbesar kedua (`34`) kini menempati posisi kedua dari kanan.",
        },
        trap: "Baca perintah soal dua kali! Apakah yang diminta hasil setelah iterasi pertama (`i = 0`), iterasi kedua (`i = 1`), atau hasil akhir seluruh algoritma? Jangan sampai salah berhenti!",
      },
    ],
    cheatSheet: [
      { term: "Terminator (Oval)", detail: "START (0 masuk, 1 keluar) dan END (1 masuk, 0 keluar)." },
      { term: "Process (Persegi Panjang)", detail: "1 masuk, 1 keluar — untuk inisialisasi (`Total = 0`), assignment, dan kalkulasi." },
      { term: "Input/Output (Jajar Genjang)", detail: "1 masuk, 1 keluar — khusus membaca input user (`INPUT`) atau mencetak hasil (`PRINT`)." },
      { term: "Decision (Belah Ketupat)", detail: "1 masuk, 2 keluar (YES/True dan NO/False) — dipakai untuk percabangan dan syarat loop." },
      { term: "Percabangan Bertingkat", detail: "Dicek dari atas ke bawah; begitu satu cabang YES dieksekusi, cabang bawahnya dilewati dan langsung ke END." },
      { term: "Deteksi Infinite Loop", detail: "Cek 3 hal: inisialisasi awal, arah panah balik loop, dan apakah counter outer/inner benar-benar berubah." },
      { term: "Batas <= vs <", detail: "`i <= N` bersifat inklusif (N ikut diproses), sedangkan `i < N` eksklusif (berhenti sebelum N)." },
      { term: "Bubble Sort Pass-1 (i = 0)", detail: "Bandingkan pasangan bersebelahan dari kiri ke kanan; di akhir pass pertama, elemen terbesar pasti ada di paling kanan." },
    ],
  },
  {
    id: "basics-io",
    issueNumber: "02",
    title: "Dasar Python, Variabel & I/O",
    subtitle: "Memori variabel, dynamic typing, operator, jebakan input(), print(sep/end), & f-string",
    examWeight: "~13% UAS",
    accentTag: "FUNDAMENTALS",
    readingMinutes: 12,
    summary:
      "Keliatannya bab paling dasar, tetapi justru di sinilah jebakan receh UAS paling sering memakan korban: nama variabel vs built-in shadowing (`list = 5`), trik in-place swap, `input()` yang selalu mengembalikan `str`, parameter `sep`/`end` pada `print()`, sampai ketelitian menghitung spasi di f-string.",
    introParagraphs: [
      "Kalau ada satu bab yang paling sering bikin mahasiswa bilang 'ya ampun, padahal gampang banget, kenapa aku salah?!', bab inilah pelakunya. Soal-soal dasar Python dan Input/Output menyumbang sekitar 13% bobot UAS dan hampir semuanya bermain di detail perilaku Python yang sering dianggap sepele.",
      "Supaya poin dari bab ini aman 100%, kita tidak akan sekadar menghafal sintaks, melainkan memahami cara Python berpikir: bagaimana variabel menyimpan referensi nilai di memori, kenapa `input()` tidak peduli kamu mengetik angka, bagaimana `print()` menyusun teks di layar, serta cara membaca format f-string sampai ke jumlah spasinya.",
    ],
    sections: [
      {
        heading: "1. Variabel, Memori, Dynamic Typing & Built-in Shadowing",
        paragraphs: [
          "Di Python, variabel bisa kamu bayangkan sebagai label nama yang ditempelkan pada sebuah objek nilai di memori komputer. Karena Python menganut *dynamic typing*, kamu tidak perlu mendeklarasikan tipe data di awal seperti di C atau Java. Bahkan, satu nama variabel yang sama boleh berpindah menunjuk nilai bertipe lain di baris berikutnya—misalnya awalnya menyimpan `list`, lalu diubah menjadi `int`, dan Python tidak akan protes sama sekali.",
          "Agar kode bisa dijalankan tanpa `SyntaxError`, nama variabel wajib memenuhi empat aturan: hanya boleh berisi huruf, angka, dan garis bawah (`_`); tidak boleh diawali angka; tidak boleh mengandung spasi atau simbol seperti tanda strip (`-`); dan tidak boleh memakai *reserved keyword* milik Python seperti `if`, `for`, `while`, `class`, `def`, `return`, `True`, atau `None`. Selain aturan wajib itu, komunitas Python sepakat memakai konvensi gaya `snake_case` (huruf kecil semua dipisah underscore, misalnya `nilai_akhir`) untuk variabel biasa, sementara `PascalCase` dipakai untuk nama Class.",
          "Nah, di sinilah jebakan UAS paling terkenal muncul: bedakan *reserved keyword* dengan *built-in name*! Kata seperti `list`, `str`, `int`, `sum`, atau `len` bukanlah reserved keyword—mereka hanyalah nama fungsi/tipe bawaan Python. Artinya, menulis `list = 5` itu 100% VALID secara sintaks dan TIDAK menghasilkan error! Praktik ini disebut *built-in shadowing* (menimpa nama bawaan). Memang buruk untuk proyek nyata karena fungsi `list()` jadi tidak bisa dipakai lagi, tetapi di soal UAS kamu harus tahu bahwa kode tersebut jalan mulus dan mencetak `5`.",
        ],
        analogy: {
          title: "Analogi: Label Sticky Note di Gudang Memori",
          text: "Variabel bukan kotak permanen berukuran tetap, melainkan sticky note yang kamu tempel di barang. Sticky note bertuliskan `data` bisa kamu cabut dari kotak berisi daftar belanja (`[1, 2, 3]`) lalu tempelkan ke angka `5` tanpa masalah—itulah dynamic typing.",
        },
        code: `# 1. Penamaan variabel yang valid vs SyntaxError:
nilai_akhir = 90    # VALID & sesuai konvensi snake_case
_temp2 = 100        # VALID (boleh diawali underscore, boleh ada angka di tengah/akhir)
NilaiAkhir = 90     # VALID, tapi gaya PascalCase (konvensi untuk Class)
# 1nilai = 90       # SyntaxError: tidak boleh diawali angka
# nilai-akhir = 90  # SyntaxError: tanda '-' dibaca sebagai pengurangan
# class = 90        # SyntaxError: 'class' adalah reserved keyword

# 2. Jebakan UAS: Dynamic typing & built-in shadowing
list = [1, 2, 3]    # Menimpa nama built-in 'list' -> TIDAK error!
list = 5            # Dynamic typing: tipe berubah dari list ke int -> TIDAK error!
print(list, type(list))`,
        codeCaption: "Membedakan aturan sintaks wajib, konvensi snake_case, dan perilaku built-in shadowing.",
        output: `5 <class 'int'>`,
        wrongVsRight: {
          wrong: "Menjawab `SyntaxError` atau `TypeError` saat melihat kode `list = [1, 2, 3]; list = 5; print(list)`.",
          right: "Menjawab output `5`, karena `list` bukan reserved keyword dan Python mendukung dynamic typing.",
          why: "Python hanya melarang pemakaian reserved keyword (`if`, `class`, `def`, dll.) sebagai nama variabel. Nama built-in seperti `list`, `sum`, atau `id` tetap boleh di-assign ulang.",
        },
        quickCheck: {
          question: "Dari nama variabel berikut: `total_harga`, `2nd_place`, `for`, `sum`, `nama-siswa`, mana saja yang VALID di Python?",
          answer: "Hanya `total_harga` dan `sum` yang valid! `2nd_place` diawali angka, `for` adalah reserved keyword, dan `nama-siswa` memakai tanda strip (`-`). `sum` valid walau merupakan nama fungsi built-in.",
        },
        trap: "Jangan sampai tertukar! `class = 5` itu `SyntaxError` (reserved keyword), sedangkan `list = 5` atau `str = 'halo'` itu TIDAK error (built-in shadowing).",
      },
      {
        heading: "2. Tipe Data Dasar, Operator Aritmatika & Trik In-Place Swap",
        paragraphs: [
          "Empat tipe data primitif yang menjadi fondasi semua program Python adalah `int` (bilangan bulat seperti `42`, `-7`), `float` (bilangan desimal seperti `3.14`, `5.0`), `str` (teks di dalam tanda kutip), dan `bool` (`True` atau `False`). Yang sering menjebak mahasiswa adalah bagaimana operator aritmatika mengubah tipe data—terutama tiga jenis operator pembagian di Python.",
          "Operator pembagian biasa `/` di Python 3 SELALU menghasilkan `float`, bahkan ketika angkanya habis dibagi: `10 / 2` hasilnya `5.0`, bukan `5`. Kalau kamu butuh hasil bulat ke bawah (*floor division*), gunakan `//` (`7 // 2` menghasilkan `3`, dan hati-hati dengan angka negatif: `-7 // 2` dibulatkan ke bawah menuju minus tak hingga menjadi `-4`). Untuk mencari sisa bagi (*modulo*), gunakan `%` (`7 % 2` adalah `1`, sangat sering dipakai untuk mengecek genap/ganjil). Sementara untuk perpangkatan, Python memakai `**` (`2 ** 3` adalah `8`), BUKAN `^` (di Python, `^` adalah operator bitwise XOR).",
          "Di UAS Berkom, operator aritmatika juga sering diuji lewat pola klasik bernama *in-place swap*—menukar nilai dua variabel `a` dan `b` tanpa membuat variabel sementara (`temp`). Caranya memakai tiga baris penjumlahan dan pengurangan berurutan: `a = a + b`, lalu `b = a - b`, lalu `a = a - b`. Meski di Python modern kita bisa menulis `a, b = b, a`, pola tiga baris ini tetap populer di ujian karena menguji kemampuanmu melacak perubahan variabel baris demi baris.",
        ],
        analogy: {
          title: "Analogi: Membagi 7 Potong Pizza ke 2 Orang",
          text: "Kalau kamu pakai `/` (`7 / 2`), tiap orang dapat 3.5 potong (dipotong persis). Kalau pakai `//` (`7 // 2`), tiap orang dapat 3 potong utuh. Nah, sisa 1 potong yang tidak dibagi itulah hasil modulo `%` (`7 % 2 = 1`).",
        },
        code: `# 1. Perbedaan operator aritmatika Python:
print("10 / 2  =", 10 / 2)    # 5.0 (selalu float!)
print("7 // 2  =", 7 // 2)    # 3   (floor division)
print("-7 // 2 =", -7 // 2)   # -4  (dibulatkan ke bawah, bukan -3!)
print("7 % 2   =", 7 % 2)     # 1   (sisa bagi)
print("2 ** 3  =", 2 ** 3)    # 8   (pangkat)

# 2. Pola UAS: In-place swap tanpa variabel sementara
a = 10
b = 20
a = a + b
b = a - b
a = a - b
print("Setelah swap:", a, b)`,
        codeCaption: "Perhatikan hasil float pada `/` serta alur pertukaran nilai `a` dan `b` tanpa variabel `temp`.",
        output: `10 / 2  = 5.0
7 // 2  = 3
-7 // 2 = -4
7 % 2   = 1
2 ** 3  = 8
Setelah swap: 20 10`,
        traceTable: {
          headers: ["Baris Kode", "Perhitungan", "Nilai a", "Nilai b"],
          rows: [
            ["a = 10; b = 20", "Inisialisasi awal", "10", "20"],
            ["a = a + b", "a = 10 + 20", "30", "20"],
            ["b = a - b", "b = 30 - 20 (nilai a lama!)", "30", "10"],
            ["a = a - b", "a = 30 - 10 (nilai b lama!)", "20", "10"],
          ],
        },
        wrongVsRight: {
          wrong: "Mengira `10 / 2` menghasilkan `5` (integer), atau memakai `2 ^ 3` untuk menghitung dua pangkat tiga.",
          right: "Selalu ingat `10 / 2` -> `5.0` (float), gunakan `10 // 2` jika ingin `5` (int), dan gunakan `2 ** 3` untuk pangkat.",
          why: "Di soal predict-output UAS, menulis `5` padahal output sebenarnya `5.0` bisa langsung dianggap salah karena tipe keluarannya berbeda.",
        },
        quickCheck: {
          question: "Apa hasil dari ekspresi `15 // 4 + 15 % 4` dan apa tipe datanya?",
          answer: "`6` bertipe `int`. Karena `15 // 4` menghasilkan `3` dan `15 % 4` menghasilkan `3`, maka `3 + 3 = 6` (keduanya integer, tidak ada operator `/`).",
        },
        trap: "Hati-hati dengan prioritas operator: pangkat (`**`) dieksekusi lebih dulu sebelum perkalian/pembagian (`*`, `/`, `//`, `%`), baru penjumlahan/pengurangan (`+`, `-`). Contoh: `2 + 3 * 2 ** 2` = `2 + 3 * 4` = `14`.",
      },
      {
        heading: "3. Jebakan input() di Python & Google Colab",
        paragraphs: [
          "Salah satu miskonsepsi terbesar pemula adalah mengira fungsi `input()` cukup pintar untuk mengenali apakah pengguna mengetik angka atau teks. Kenyataannya, tidak peduli kamu menjalankan kode di terminal, VS Code, Jupyter Notebook, ataupun Google Colab, `input()` SELALU mengembalikan nilai bertipe `str` (string/teks). Kalau pengguna mengetik `10` lalu menekan Enter, Python menyimpannya sebagai teks `\"10\"`, bukan angka `10`.",
          "Akibatnya bisa fatal sekaligus mengecoh jika kamu lupa mengonversi tipe datanya. Di Python, operator `+` dan `*` punya arti khusus untuk string: `+` berarti penggabungan teks (*concatenation*), sehingga `\"10\" + \"5\"` menghasilkan `\"105\"` (bukan `15`). Lebih menjebak lagi, operator `*` antara string dan integer berarti pengulangan teks (*string repetition*), sehingga `\"10\" * 5` TIDAK error, melainkan menghasilkan `\"1010101010\"`!",
          "Supaya input pengguna bisa dihitung secara matematis, kamu wajib membungkus `input()` dengan fungsi konversi tipe data: `int(input(...))` untuk bilangan bulat atau `float(input(...))` untuk bilangan desimal. Namun ingat juga batasannya: kalau pengguna mengetik `\"3.14\"` lalu langsung kamu masukkan ke `int(\"3.14\")`, Python akan melempar `ValueError` karena string desimal harus diubah ke `float` dulu sebelum (jika perlu) dijadikan `int`.",
        ],
        analogy: {
          title: "Analogi: Amplop Surat dari Pengguna",
          text: "Fungsi `input()` itu seperti petugas pos yang menerima tulisan tangan di atas kertas. Walaupun isinya angka '10', di mata petugas pos itu tetap sekadar coretan tinta (teks). Kamu sendiri yang harus menerjemahkannya jadi nilai angka memakai `int()` atau `float()` sebelum masuk ke kalkulator.",
        },
        code: `# Misalkan saat dijalankan (termasuk di Google Colab), user mengetik: 10
x = input("Masukkan angka: ")   # x bertipe str -> "10"
y = 5                           # y bertipe int -> 5

print(type(x))                  # <class 'str'>
print(x * y)                    # String repetition -> "1010101010", BUKAN 50!
print(x + "5")                  # String concatenation -> "105"

# Cara yang benar jika ingin operasi matematika:
umur = int(input("Masukkan umur: "))   # Misal user ketik 19 -> int 19
print(umur + 5)                        # 24`,
        codeCaption: "Tanpa konversi `int()`/`float()`, perkalian `str * int` mengulang teks dan penjumlahan `str + str` menyambung teks.",
        output: `<class 'str'>
1010101010
105
24`,
        wrongVsRight: {
          wrong: "Menulis `x = input('Angka: '); print(x * 5)` dan mengira outputnya `50` (atau mengira akan terjadi `TypeError`).",
          right: "Menulis `x = int(input('Angka: '))` atau `float(input('Angka: '))` jika nilai tersebut akan dipakai berhitung.",
          why: "Di Python, `str * int` itu legal dan melakukan pengulangan teks. Yang menyebabkan `TypeError` adalah `str + int` (misalnya `\"10\" + 5`).",
        },
        quickCheck: {
          question: "Jika user mengetik `7` pada `a = input()` dan `3` pada `b = input()`, apa output dari `print(a + b)` dan `print(int(a) + int(b))`?",
          answer: "`a + b` mencetak `73` (penggabungan dua string `\"7\"` dan `\"3\"`), sedangkan `int(a) + int(b)` mencetak `10` (penjumlahan dua integer).",
        },
        trap: "Soal UAS favorit: `x = input(); y = 5; print(x * y)` dengan input `10`. Jangan jawab `50` dan jangan jawab `TypeError`—jawabannya adalah `1010101010`!",
      },
      {
        heading: "4. Menguasai print() dengan sep dan end",
        paragraphs: [
          "Fungsi `print()` terlihat sederhana, padahal ia menyimpan dua parameter bawaan (*keyword arguments*) yang sangat sering dipakai pembuat soal UAS untuk mengecek ketelitianmu: `sep` dan `end`. Memahami nilai default keduanya akan membuatmu bisa memprediksi output persis hingga ke spasi dan pergantian barisnya.",
          "Parameter `sep` (singkatan dari *separator*) menentukan karakter pemisah yang diselipkan Python DI ANTARA setiap argumen yang kamu kirim ke dalam satu panggilan `print()`. Secara default, nilainya adalah satu spasi (`sep=' '`), makanya `print('Halo', 'Dunia')` otomatis tercetak `Halo Dunia`. Jika kamu menggantinya menjadi `sep='-'` atau `sep='|'`, maka seluruh koma pemisah argumen akan digantikan karakter tersebut—bukan spasi lagi.",
          "Sementara itu, parameter `end` menentukan karakter apa yang dicetak DI PALING UJUNG setelah semua argumen selesai ditampilkan. Secara default, nilainya adalah karakter baris baru (`end='\\n'`), itulah sebabnya setiap panggilan `print()` berikutnya otomatis turun ke baris baru. Begitu kamu mengubah `end` menjadi sesuatu yang tidak mengandung `\\n` (misalnya `end='!'` atau `end=' '`), kursor layar TIDAK pindah baris, sehingga output dari `print()` berikutnya akan langsung menyambung di baris yang sama!",
        ],
        analogy: {
          title: "Analogi: Gerbong Kereta dan Tanda Titik di Akhir Kalimat",
          text: "`sep` itu seperti sambungan besi antar-gerbong di dalam satu rangkaian kereta (`print` yang sama). Sedangkan `end` adalah apa yang terjadi di ujung belakang kereta—apakah kita ganti rel ke baris baru (`\\n`), atau kereta berikutnya langsung ditempel di belakangnya (`end='!'`).",
        },
        code: `# 1. Mengubah sep (pemisah antar argumen):
print("Python", "is", "Fun", sep="-")

# 2. Menggabungkan sep dan end (pola studi kasus UAS):
print("The value is:", 5 * 2, sep="|", end="!")
print(" Done")

# 3. Menghilangkan spasi sama sekali dengan sep="" dan end="":
print("A", "B", "C", sep="", end="")
print("D")`,
        codeCaption: "Perhatikan bagaimana `end='!'` membuat `print(' Done')` menempel langsung di baris kedua tanpa pindah baris.",
        output: `Python-is-Fun
The value is:|10! Done
ABCD`,
        wrongVsRight: {
          wrong: "Menulis `The value is: | 10 !` lalu `Done` di baris baru karena otomatis menambahkan spasi di sekitar `|` dan mengira setiap `print()` selalu pindah baris.",
          right: "Menulis `The value is:|10! Done` dalam satu baris—tidak ada spasi ekstra di sekitar `sep='|'`, dan spasi sebelum `Done` berasal dari dalam string `' Done'` sendiri.",
          why: "`sep` sepenuhnya MENGGANTIKAN spasi default antar argumen, dan `end` sepenuhnya MENGGANTIKAN newline default di akhir `print()`.",
        },
        quickCheck: {
          question: "Apa output persis dari dua baris berikut?\n`print(1, 2, 3, sep=':', end='...')`\n`print(4, 5)`",
          answer: "`1:2:3...4 5` dalam satu baris. Panggilan pertama menaruh `:` di antara 1, 2, 3 dan menutup dengan `...` tanpa pindah baris; panggilan kedua menyambung tepat di sebelahnya dengan `sep` default (spasi).",
        },
        trap: "Hati-hati spasi tersembunyi di dalam string! Pada `print(' Done')`, ada satu spasi di depan kata `Done`. Jika soal menulis `print('Done')` tanpa spasi setelah `end='!'`, hasilnya jadi `!Done` (nempel tanpa spasi).",
      },
      {
        heading: "5. f-String Formatting Mendalam: Alignment, Lebar Kolom & Desimal",
        paragraphs: [
          "Sejak Python 3.6, *f-string* (formatted string literal, diawali huruf `f` sebelum tanda kutip seperti `f\"...\"`) menjadi cara paling rapi dan populer untuk menyisipkan nilai variabel sekaligus mengatur tampilannya. Di UAS Berkom, soal f-string hampir selalu menguji dua hal bersamaan: perataan teks dengan lebar kolom tertentu, serta pembulatan angka desimal.",
          "Aturan format ditulis setelah tanda titik dua `:` di dalam kurung kurawal `{variabel:format}`. Untuk perataan teks (*alignment*), ada tiga simbol yang bentuk panahnya sangat intuitif: `<` untuk rata kiri (teks di kiri, sisa spasi di kanan), `>` untuk rata kanan (sisa spasi di kiri, teks di kanan), dan `^` untuk rata tengah (sisa spasi dibagi kiri dan kanan). Angka setelah simbol panah menyatakan TOTAL lebar kolom dalam jumlah karakter—bukan jumlah spasi tambahannya! Jadi kalau `nama = 'Budi'` (panjang 4 karakter) diformat dengan `{nama:<10}`, total lebarnya 10 karakter: 4 huruf `'Budi'` diikuti tepat `10 - 4 = 6` spasi kosong di sebelah kanan.",
          "Untuk angka desimal (`float`), format `.Nf` (seperti `.1f` atau `.2f`) menampilkan tepat `N` angka di belakang koma. Hal paling penting yang wajib diingat: `.1f` atau `.2f` melakukan PEMBULATAN (*rounding*), BUKAN memotong digit begitu saja (*truncation*). Jadi `85.678` dengan `:.1f` menjadi `85.7` (bukan `85.6`), dan `7` dengan `:.2f` akan diberi nol tambahan menjadi `7.00`. Kamu bahkan bisa menggabungkan alignment dan desimal sekaligus, misalnya `{skor:>8.2f}` artinya rata kanan lebar total 8 karakter dengan 2 angka di belakang koma.",
        ],
        analogy: {
          title: "Analogi: Kotak Formulir Kertas Berpetak",
          text: "Bayangkan formulir pendaftaran yang punya 10 kotak huruf untuk menulis nama. Kalau kamu menulis 'BUDI' rata kiri (`<10`), hurufnya mengisi kotak 1 sampai 4, dan kotak 5 sampai 10 dibiarkan kosong (6 spasi). Total kotaknya tetap 10, bukan 4 + 10 = 14.",
        },
        code: `nama = "Budi"       # panjang = 4 karakter
skor = 85.678

# 1. Pola soal UAS: kombinasi rata kiri lebar 10 + pembulatan 1 desimal
print(f"Siswa {nama:<10} mendapat nilai {skor:.1f}")

# 2. Perbandingan alignment <, >, ^ dengan batas '|' agar spasi terlihat jelas
print(f"Kiri  : |{nama:<8}|")
print(f"Kanan : |{nama:>8}|")
print(f"Tengah: |{nama:^8}|")

# 3. Pembulatan desimal & nol tambahan
pi = 3.14159
bulat = 7
print(f"Pi = {pi:.2f}, Bulat = {bulat:.2f}")`,
        codeCaption: "Hitung panjang string aslinya dulu, lalu kurangkan dari angka lebar kolom untuk tahu jumlah spasi pengisinya.",
        output: `Siswa Budi       mendapat nilai 85.7
Kiri  : |Budi    |
Kanan : |    Budi|
Tengah: |  Budi  |
Pi = 3.14, Bulat = 7.00`,
        traceTable: {
          headers: ["Ekspresi f-String", "Nilai Asli", "Lebar / Presisi", "Perhitungan Spasi / Pembulatan", "Hasil Persis"],
          rows: [
            ["{nama:<10}", "'Budi' (4 char)", "Rata kiri, lebar 10", "10 - 4 = 6 spasi di kanan", "'Budi      '"],
            ["{nama:>8}", "'Budi' (4 char)", "Rata kanan, lebar 8", "8 - 4 = 4 spasi di kiri", "'    Budi'"],
            ["{nama:^8}", "'Budi' (4 char)", "Rata tengah, lebar 8", "4 spasi dibagi 2 kiri, 2 kanan", "'  Budi  '"],
            ["{skor:.1f}", "85.678", "1 digit desimal", "Digit ke-2 adalah 7 (>=5) -> naik", "'85.7'"],
            ["{bulat:.2f}", "7", "2 digit desimal", "Tambah .00 di belakang", "'7.00'"],
          ],
        },
        wrongVsRight: {
          wrong: "Mengira `{nama:<10}` menambah 10 spasi setelah `'Budi'`, atau mengira `{85.678:.1f}` memotong menjadi `85.6`.",
          right: "Menghitung sisa spasi = `lebar_kolom - len(nama)` (yaitu `10 - 4 = 6` spasi) dan selalu membulatkan desimal pada `:.1f` (`85.678` -> `85.7`).",
          why: "Angka setelah `<`, `>`, atau `^` selalu menyatakan lebar TOTAL kolom termasuk teksnya. Jika panjang teks sudah melebihi lebar kolom, teks tidak dipotong—hanya tidak ada spasi tambahan.",
        },
        quickCheck: {
          question: "Jika `kode = 'AI'` dan `harga = 12.345`, berapa jumlah spasi di sebelah kiri `'AI'` pada `f'|{kode:>6}|'` dan apa hasil `f'{harga:.2f}'`?",
          answer: "Ada `4` spasi di sebelah kiri `'AI'` (`6 - 2 = 4`, sehingga hasilnya `|    AI|`). Sedangkan `f'{harga:.2f}'` menghasilkan `12.35` (dibulatkan ke 2 angka desimal).",
        },
        trap: "Perhatikan spasi di luar kurung kurawal juga! Pada `f'Siswa {nama:<10} mendapat'`, ada 6 spasi dari `{nama:<10}` DITAMBAH 1 spasi literal sebelum kata `mendapat`, sehingga total ada 7 spasi di antara `Budi` dan `mendapat`.",
      },
    ],
    cheatSheet: [
      { term: "snake_case", detail: "Konvensi penamaan variabel Python (huruf kecil + underscore, misal `nilai_akhir`)." },
      { term: "Reserved vs Built-in", detail: "`class = 5` itu `SyntaxError`, tetapi `list = 5` VALID (built-in shadowing, bukan keyword)." },
      { term: "/ vs // vs % vs **", detail: "`/` selalu `float` (`10/2 = 5.0`), `//` floor division, `%` sisa bagi, `**` pangkat." },
      { term: "In-Place Swap", detail: "`a=a+b; b=a-b; a=a-b` menukar nilai `a` dan `b` tanpa variabel `temp`." },
      { term: "input() selalu str", detail: "Di VS Code maupun Google Colab, `input()` selalu return `str` — bungkus `int()`/`float()` untuk matematika." },
      { term: '"10" * 5', detail: 'String repetition menghasilkan `"1010101010"`, bukan `50` dan bukan `TypeError`.' },
      { term: "print(sep, end)", detail: "`sep` mengganti spasi antar argumen; `end` mengganti newline (`\\n`) di akhir `print()`." },
      { term: "f-String :<10 & :.1f", detail: "`<` kiri, `>` kanan, `^` tengah (angka = lebar TOTAL); `:.1f` membulatkan 1 angka desimal." },
    ],
  },
];
