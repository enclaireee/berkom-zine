import { LearningModule, TopicId } from "@/types/quiz";

export const TOPIC_LABELS: Record<TopicId, string> = {
  flowchart: "Flowchart & Pseudocode",
  "basics-io": "Dasar Python & I/O",
  conditionals: "Boolean & Percabangan",
  loops: "Perulangan & Pola",
  lists: "List & Slicing",
  "tuples-dicts": "Tuple & Dictionary",
  functions: "Fungsi, Scope & Rekursi",
  oop: "OOP Python",
};

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: "flowchart",
    issueNumber: "01",
    title: "Algoritma, Flowchart & Pseudocode",
    subtitle: "Simbol standar, tracing loop, cari bug flowchart, & Bubble Sort",
    examWeight: "~10% UAS",
    accentTag: "ALGORITHMS",
    summary:
      "Soal flowchart & pseudocode di UAS biasanya gak susah secara teori, tapi super ngelatih ketelitian. Kuncinya cuma tiga: hafal bentuk simbol, telusuri panah satu-satu pakai coretan, dan cek apakah loop-nya beneran bisa berhenti.",
    sections: [
      {
        heading: "1. Simbol Wajib Flowchart & Jumlah Garis Alir",
        body: "Setiap bangun datar di flowchart punya arti khusus dan aturan berapa garis panah (flow line) yang boleh masuk/keluar. Di UAS sering ditanya simbol apa yang dipakai buat inisialisasi variabel kayak Total = 0 beserta jumlah panahnya.",
        code: `# Ringkasan simbol flowchart yang wajib hafal:
[ Oval / Terminator ]  -> START atau END
                          START: 0 masuk, 1 keluar
                          END  : 1 masuk, 0 keluar

[ Persegi Panjang ]    -> Process (assignment & hitungan, misal Total = 0, i = i + 1)
                          1 garis masuk, 1 garis keluar

[ Jajar Genjang ]      -> Input / Output (INPUT N, PRINT X)
                          1 garis masuk, 1 garis keluar

[ Belah Ketupat ]      -> Decision / Kondisi (i <= N ?, IMT > 27 ?)
                          1 garis masuk, 2 garis keluar (YES/True & NO/False)

[ Lingkaran Kecil ]    -> Connector (penghubung alur di halaman yang sama)`,
        trap: "Inisialisasi `Total = 0` itu pakai Persegi Panjang (Process), BUKAN Jajar Genjang (Input/Output), karena nilainya gak diketik sama user.",
      },
      {
        heading: "2. Membaca Percabangan Bertingkat (Kasus BMI / IMT)",
        body: "Flowchart percabangan berantai bekerja persis kayak `if / elif / else`. Cek dari belah ketupat paling atas: kalau YES langsung cetak kategorinya lalu lompat ke END; kalau NO baru turun ke belah ketupat berikutnya.",
        code: `# Alur flowchart hitung IMT (pola soal UAS):
START
  -> INPUT(Height), INPUT(Weight)
  -> IMT = Weight / (Height * Height)
  -> Decision 1: IMT > 27 ?
       YES -> PRINT("Obesity") -> END
       NO  -> Decision 2: 27 >= IMT > 25 ?
                YES -> PRINT("Overweight") -> END
                NO  -> Decision 3: 25 >= IMT >= 18.5 ?
                         YES -> PRINT("Ideal") -> END
                         NO  -> PRINT("Underweight") -> END`,
        trap: "Kalau disuruh pilih flowchart yang benar, perhatikan tanda panah YES/NO-nya jangan sampai kebalik dan pastikan semua cabang akhirnya nyambung ke END.",
      },
      {
        heading: "3. Tracing Flowchart Perulangan (Pakai Tabel Coretan)",
        body: "Jangan pernah ngitung loop flowchart di kepala doang — gampang meleset 1 iterasi! Tulis nilai setiap variabel sebelum masuk decision, cek YES/NO, lalu update variabelnya sampai keluar di cabang NO.",
        code: `# Contoh flowchart akumulasi kuadrat ganjil (Input N = 5):
X = 0, i = 1

Iterasi 1: i <= 5 (1 <= 5 -> YES) -> X = 0 + 1*1 = 1  ; i = 1 + 2 = 3
Iterasi 2: i <= 5 (3 <= 5 -> YES) -> X = 1 + 3*3 = 10 ; i = 3 + 2 = 5
Iterasi 3: i <= 5 (5 <= 5 -> YES) -> X = 10 + 5*5 = 35; i = 5 + 2 = 7
Iterasi 4: i <= 5 (7 <= 5 -> NO)  -> PRINT X -> END`,
        output: "35",
        trap: "Bedakan kondisi `i <= N` (inklusif, 5 masih ikut) vs `i < N` (eksklusif, 5 gak ikut).",
      },
      {
        heading: "4. Cara Cepat Menemukan Bug di Flowchart",
        body: "Kalau ada soal 'Apa kesalahan logika di flowchart ini?', hampir pasti jawabannya salah satu dari 3 hal: (1) lupa inisialisasi awal, (2) panah loop balik ke tempat yang salah (misal balik ke inisialisasi jadi ke-reset terus), atau (3) lupa menaikkan counter sehingga terjadi infinite loop.",
        code: `# Contoh klasik bug nested loop segitiga angka di UAS:
n = 5, i = 1
while i <= n:          # Outer loop (biru)
    j = 1
    while j <= i:      # Inner loop (merah)
        print(j, end=" ")
        j = j + 1      # Inner counter ada
    print()            # Pindah baris
    # BUG! Tidak ada i = i + 1 sebelum panah balik ke i <= n!`,
        trap: "Karena `i` gak pernah naik dari 1, kondisi `i <= 5` bakal True selamanya -> Infinite Loop!",
      },
      {
        heading: "5. Tracing Pseudocode: Deret & Bubble Sort Pass Pertama",
        body: "Di soal pseudocode UAS, sering banget muncul Bubble Sort dan ditanya isi array TEPAT setelah iterasi outer-loop pertama (`i = 0`). Cara kerjanya: bandingkan elemen bersebelahan dari kiri ke kanan, kalau kiri > kanan, tukar (swap).",
        code: `A = [64, 34, 25, 12, 22]

# Outer loop i = 0 (Pass pertama):
# j = 0: bandingkan 64 & 34 -> 64 > 34 -> SWAP -> [34, 64, 25, 12, 22]
# j = 1: bandingkan 64 & 25 -> 64 > 25 -> SWAP -> [34, 25, 64, 12, 22]
# j = 2: bandingkan 64 & 12 -> 64 > 12 -> SWAP -> [34, 25, 12, 64, 22]
# j = 3: bandingkan 64 & 22 -> 64 > 22 -> SWAP -> [34, 25, 12, 22, 64]`,
        output: "[34, 25, 12, 22, 64]",
        trap: "Jangan langsung pilih array yang sudah urut total `[12, 22, 25, 34, 64]`! Baca soalnya baik-baik: biasanya cuma minta hasil setelah iterasi PERTAMA.",
      },
    ],
    cheatSheet: [
      { term: "Process (Persegi Panjang)", detail: "1 masuk, 1 keluar — untuk assignment & kalkulasi (misal Total = 0)." },
      { term: "Input/Output (Jajar Genjang)", detail: "1 masuk, 1 keluar — khusus baca input user atau cetak output." },
      { term: "Decision (Belah Ketupat)", detail: "1 masuk, 2 keluar (YES/NO) — untuk kondisi percabangan atau loop." },
      { term: "Terminator (Oval)", detail: "START (1 keluar) dan END (1 masuk)." },
      { term: "Cek Infinite Loop", detail: "Pastikan variabel counter benar-benar berubah sebelum panah balik ke decision." },
      { term: "Bubble Sort Pass-1", detail: "Setelah i = 0 selesai, elemen paling besar pasti sudah di posisi paling kanan." },
    ],
  },
  {
    id: "basics-io",
    issueNumber: "02",
    title: "Dasar Python, Variabel & I/O",
    subtitle: "Aturan nama variabel, jebakan input(), print(sep/end), & f-string",
    examWeight: "~13% UAS",
    accentTag: "FUNDAMENTALS",
    summary:
      "Keliatannya bab paling gampang, tapi justru di sini banyak jebakan receh yang sering bikin hilang poin: `input()` yang selalu string, `print()` dengan `sep`/`end`, f-string alignment, dan shadowing nama built-in.",
    sections: [
      {
        heading: "1. Aturan Nama Variabel, snake_case & Built-in Shadowing",
        body: "Aturan wajib nama variabel di Python: hanya boleh huruf, angka, dan underscore (`_`), TIDAK boleh diawali angka, TIDAK boleh ada spasi atau tanda strip (`-`), dan TIDAK boleh memakai reserved keyword (`if`, `for`, `class`, `def`, `return`). Konvensi gaya penulisan variabel di Python adalah `snake_case` (huruf kecil dipisah underscore).",
        code: `# Contoh valid vs invalid:
nilai_akhir = 90   # VALID & sesuai konvensi snake_case
NilaiAkhir = 90    # Valid, tapi PascalCase (biasanya untuk nama Class)
# 1nilai = 90      # SyntaxError (diawali angka)
# nilai-akhir = 90 # SyntaxError (pakai strip -)
# class = 90       # SyntaxError ('class' itu reserved keyword)

# JEBAKAN: nama built-in (list, str, sum) BUKAN reserved keyword!
list = [1, 2, 3]
list = 5           # Dynamic typing: boleh ganti tipe & tidak error!
print(list)`,
        output: "5",
        trap: "`list = 5` itu TIDAK error! `list` memang fungsi bawaan Python, tapi bukan keyword terlarang, jadi bisa ditimpa (walau di proyek asli sebaiknya dihindari).",
      },
      {
        heading: "2. Operator Aritmatika & Trik In-Place Swap",
        body: "Bedakan tiga operator pembagian di Python: `/` selalu menghasilkan `float` (10 / 2 -> 5.0), `//` adalah pembagian bulat ke bawah (floor division, 7 // 2 -> 3), dan `%` adalah sisa bagi (modulo, 7 % 2 -> 1). Untuk pangkat pakai `**` (bukan `^`).",
        code: `print(10 / 2)   # 5.0 (selalu float)
print(7 // 2)   # 3   (dibulatkan ke bawah)
print(7 % 2)    # 1   (sisa bagi)
print(2 ** 3)   # 8   (pangkat)

# Pola UAS: In-place swap tanpa variabel sementara
a = 10
b = 20
a = a + b       # a = 30, b = 20
b = a - b       # a = 30, b = 10
a = a - b       # a = 20, b = 10
print(a, b)`,
        output: `5.0
3
1
8
20 10`,
      },
      {
        heading: "3. Jebakan input() di Python & Google Colab",
        body: "Mau kamu jalankan di VS Code ataupun Google Colab, `input()` SELALU mengembalikan data bertipe `str` (teks), walaupun user mengetik angka. Kalau lupa di-convert pakai `int()` atau `float()`, operasi `+` jadi menggabungkan teks dan `*` jadi mengulang teks!",
        code: `x = input("Masukkan angka: ")  # Misal user ketik 10 -> x = "10" (str!)
y = 5
print(x * y)                   # String repetition, BUKAN 50!

# Cara yang benar & aman untuk angka bulat:
umur = int(input("Masukkan umur: "))
print(umur + 5)`,
        output: "1010101010",
        trap: '`"10" * 5` menghasilkan `"1010101010"`, bukan `50` dan bukan `TypeError`!',
      },
      {
        heading: "4. Menguasai print() dengan sep dan end",
        body: "Fungsi `print()` punya dua parameter penting yang hampir selalu keluar di UAS: `sep` (separator, pemisah antar argumen — default-nya spasi `' '`) dan `end` (penutup di akhir cetak — default-nya pindah baris `'\\n'`).",
        code: `print("Python", "is", "Fun", sep="-")
print("The value is:", 5 * 2, sep="|", end="!")
print(" Done")`,
        output: `Python-is-Fun
The value is:|10! Done`,
        trap: "Perhatikan `end='!'`: karena gak ada newline, `print(' Done')` langsung nempel di baris yang sama tepat setelah tanda seru!",
      },
      {
        heading: "5. f-String Formatting: Alignment & Desimal",
        body: "Dengan f-string (`f\"...\"`), kita bisa mengatur lebar kolom, perataan teks (`<` kiri, `>` kanan, `^` tengah), dan jumlah angka di belakang koma (`.1f`, `.2f`). Ingat bahwa `.1f` melakukan PEMBULATAN, bukan memotong digit.",
        code: `nama = "Budi"
skor = 85.678

# :<10 artinya lebar total 10 karakter, rata kiri ("Budi" 4 huruf + 6 spasi)
# :.1f artinya float 1 angka desimal (85.678 dibulatkan jadi 85.7)
print(f"Siswa {nama:<10} mendapat nilai {skor:.1f}")
print(f"Rata kanan: |{nama:>8}|")`,
        output: `Siswa Budi       mendapat nilai 85.7
Rata kanan: |    Budi|`,
        trap: "Hitung jumlah spasinya baik-baik! `'Budi'` panjangnya 4 huruf, jadi `{nama:<10}` menyisakan tepat 6 spasi kosong di sebelah kanan.",
      },
    ],
    cheatSheet: [
      { term: "snake_case", detail: "Konvensi penamaan variabel Python (contoh: `nilai_akhir`)." },
      { term: "list = 5", detail: "Valid! `list` adalah built-in name, bukan reserved keyword." },
      { term: "input()", detail: "Selalu return `str`. Bungkus `int(input(...))` untuk matematika." },
      { term: '"10" * 5', detail: 'String repetition -> `"1010101010"`.' },
      { term: "sep & end", detail: "`sep` antar argumen; `end` pengganti newline di ujung print." },
      { term: "f'{x:<10}' & ':.1f'", detail: "`<10` rata kiri lebar 10; `:.1f` bulatkan 1 angka di belakang koma." },
    ],
  },
  {
    id: "conditionals",
    issueNumber: "03",
    title: "Logika Boolean & Percabangan",
    subtitle: "Prioritas and/or/not, in/not in, nested if, & chained ternary",
    examWeight: "~10% UAS",
    accentTag: "LOGIC FLOW",
    summary:
      "Soal percabangan di UAS sering berbentuk reverse tracing ('nilai variabel apa yang bikin output jadi X?') atau ekspresi boolean panjang. Kuncinya: hafal urutan prioritas operator dan bedakan `if` sejajar dengan `elif`.",
    sections: [
      {
        heading: "1. Urutan Prioritas Operator Boolean",
        body: "Kalau ada ekspresi boolean panjang tanpa kurung lengkap, Python selalu mengevaluasi dengan urutan: (1) tanda kurung `()`, (2) operator perbandingan (`==`, `!=`, `<`, `>`, `<=`, `>=`, `in`), (3) `not`, (4) `and`, dan paling terakhir (5) `or`.",
        code: `a = True
b = False
c = True

# Evaluasi langkah demi langkah:
# not (a or b) and c  -> not (True) and True -> False and True -> False
# a and (not b or c)  -> True and (True or True) -> True and True -> True
if not (a or b) and c:
    print("X")
elif a and (not b or c):
    print("Y")
else:
    print("Z")`,
        output: "Y",
        trap: "Jangan kebalik: `not` dievaluasi lebih dulu daripada `and`, dan `and` lebih dulu daripada `or`!",
      },
      {
        heading: "2. Membership Operator: in & not in",
        body: "Operator `in` mengecek apakah sebuah substring ada di dalam string (atau elemen ada di dalam list/tuple/key dict). Ingat: pencarian string itu **case-sensitive** (`'A' in 'apple'` adalah `False`).",
        code: `room = "cloud"
print("oo" in room)               # False
print("u" in room)                # True
print("a" in room and not "e" in room)  # False
print("c" in room and "d" in room)      # True`,
        output: `False
True
False
True`,
      },
      {
        heading: "3. Banyak if Sejajar vs if / elif / else",
        body: "Ini perbedaan krusial yang sering keluar di soal UAS: kalau kamu menulis beberapa `if` terpisah sejajar, Python akan mengecek SEMUANYA dan bisa mencetak lebih dari satu baris. Tapi kalau pakai `if / elif / else`, begitu satu cabang `True`, semua cabang di bawahnya langsung di-skip!",
        code: `room = "cloud"
# Semua if sejajar -> dicek satu per satu!
if "f" in room or "u" in room:
    print("confused")   # True -> cetak!
if "c" in room and "d" in room:
    print("confined")   # True -> ikut tercetak juga!`,
        output: `confused
confined`,
      },
      {
        heading: "4. Nested if & Strategi Reverse Tracing",
        body: "Pada nested `if` (if di dalam if), begitu `if` luar terpenuhi, cabang `elif` luar TIDAK akan pernah dicek lagi meskipun kondisi di `if` dalam ternyata `False`.",
        code: `x = 10
y = 5
if x > 5:          # True! Masuk ke blok ini
    if y > 5:      # 5 > 5 -> False
        print("A")
    else:
        print("B") # Cetak "B"
elif x == 10:      # DILEWATI walaupun x == 10 itu benar!
    print("C")

# Reverse tracing batas angka (pola UAS #36):
# threshold = 150
# <= 120 (0.8) -> small | <= 225 (1.5) -> medium | <= 270 (1.8) -> large
# Jadi untuk "large", butuh 225 < area <= 270 (contoh: 228).`,
        output: "B",
        trap: "Kalau batasnya pakai `<=` (misal `area <= 225`), angka tepat di batas `225` masih masuk ke kategori `medium`, belum naik ke `large`!",
      },
      {
        heading: "5. Chained Ternary Operator (if-else Satu Baris)",
        body: "Python mengizinkan penulisan `if/else` ringkas dalam satu baris yang bisa dirangkai. Cara bacanya simpel dari kiri ke kanan: ambil nilai kiri kalau kondisi True, kalau False lanjut ke sebelah kanan `else`.",
        code: `nilai = 80
hasil = "A" if nilai > 85 else "B" if nilai > 70 else "C"
print(hasil)

# Setara dengan:
# if nilai > 85:
#     hasil = "A"
# elif nilai > 70:
#     hasil = "B"
# else:
#     hasil = "C"`,
        output: "B",
      },
    ],
    cheatSheet: [
      { term: "Urutan Prioritas", detail: "`()` → perbandingan/`in` → `not` → `and` → `or`." },
      { term: "if sejajar", detail: "Setiap `if` dievaluasi independen; bisa cetak lebih dari 1 hasil." },
      { term: "if / elif / else", detail: "Maksimal hanya 1 cabang yang jalan; sisanya dilewati." },
      { term: "Nested if", detail: "Masuk `if` luar = `elif` luar tidak akan pernah dicek lagi." },
      { term: "Batas <= vs <", detail: "Cek ketat di angka perbatasan saat mengerjakan reverse tracing." },
      { term: "Chained Ternary", detail: "`X if cond1 else Y if cond2 else Z` dibaca dari kiri ke kanan." },
    ],
  },
  {
    id: "loops",
    issueNumber: "04",
    title: "Perulangan (for, while & Pola)",
    subtitle: "range(), sentinel while, break/continue, while-else/for-else, & pola",
    examWeight: "~18% UAS (TERBESAR!)",
    accentTag: "HIGH FREQUENCY",
    summary:
      "Ini bab dengan porsi soal PALING BANYAK di UAS (~18%). Pastikan kamu benar-benar paham batas eksklusif `range()`, urutan eksekusi di `while` + `continue`, fitur unik `while-else`/`for-else`, dan tracing nested loop.",
    sections: [
      {
        heading: "1. Bedah Tuntas range(start, stop, step)",
        body: "`range()` menghasilkan urutan bilangan bulat. Aturan emasnya ada tiga: (1) `start` default-nya 0, (2) `stop` bersifat EKSKLUSIF (tidak ikut masuk), dan (3) SEMUA argumen `range()` wajib integer — kalau dikasih float langsung `TypeError`!",
        code: `list(range(5))          # [0, 1, 2, 3, 4]
list(range(3, 10, 2))   # [3, 5, 7, 9] (10 tidak ikut!)
list(range(5, 1, -1))   # [5, 4, 3, 2] (mundur)
list(range(2, 2))       # [] (kosong -> 0 iterasi)

# Contoh pola UAS: akumulator dengan range()
total = 0
for i in range(3, 10, 2):   # i = 3, 5, 7, 9
    total = total + 2 - i
print(total)`,
        output: "-16",
        trap: "Kalau ada soal `for i in range(-n, n, 2)` dengan `n` bertipe `float` (misal `3.5`), Python melempar `TypeError` karena `range()` menolak float!",
      },
      {
        heading: "2. while Loop & Sentinel Loop (Berhenti saat Input -1)",
        body: "Loop `while` dipakai saat kita belum tahu pasti berapa kali harus mengulang — misalnya menjumlahkan angka dari user sampai user memasukkan angka sentinel `-1`.",
        code: `# Pola UAS #14: menjumlahkan input sampai user ketik -1
total = 0
while True:
    angka = int(input("Masukkan angka (-1 untuk berhenti): "))
    if angka == -1:
        break          # Keluar DULU sebelum ditambah ke total!
    total += angka
print("Total:", total)`,
        trap: "Cek urutan barisnya! Kalau `total += angka` ditulis SEBELUM `if angka == -1: break`, maka `-1` bakal ikut mengurangin `total`.",
      },
      {
        heading: "3. break vs continue & Jebakan Posisi Update",
        body: "`break` langsung menghentikan loop terdalam seketika. `continue` hanya melompati sisa baris di iterasi saat ini lalu langsung kembali mengecek kondisi loop. Perhatikan apakah variabel dikurangi SEBELUM atau SESUDAH `print()`!",
        code: `x = 10
while x > 0:
    x -= 2          # Dikurangi DULU di awal loop!
    if x == 4:
        continue    # Skip print(4), lanjut ke iterasi x = 4 -> 2
    print(x, end=" ")`,
        output: "8 6 2 0 ",
        trap: "Angka `0` ikut tercetak! Karena saat `x = 2`, kondisi `2 > 0` masih True, lalu `x -= 2` membuatnya jadi `0`, dan `print(0)` tetap jalan sebelum loop berhenti.",
      },
      {
        heading: "4. Rahasia while-else & for-else di Python",
        body: "Di Python, loop `while` dan `for` BOLEH punya blok `else:` — ini 100% valid syntax! Blok `else` akan dieksekusi HANYA JIKA loop berakhir secara normal (habis iterasi / kondisi jadi False) dan TIDAK pernah menyentuh `break`.",
        code: `# Contoh 1: while-else (selesai normal -> else jalan)
n = 2
while n > 0:
    print(n, end=" ")
    n -= 1
else:
    print("Selesai!")

# Contoh 2: nested for-else (pola UAS #19 - cek bilangan prima)
for i in range(1, 8):
    for j in range(2, i):
        if i % j == 0:
            break       # Punya pembagi -> keluar & SKIP else!
    else:
        print(i, end=" ")`,
        output: `2 1 Selesai!
1 2 3 5 7 `,
        trap: "Untuk `i = 1` dan `i = 2`, `range(2, i)` kosong (0 iterasi). Karena gak kena `break`, blok `else` TETAP jalan dan mencetak `1` dan `2`!",
      },
      {
        heading: "5. Nested Loops, Pola Bintang & Deret Aritmatika",
        body: "Pada nested loop, untuk setiap 1 langkah outer loop, inner loop berjalan dari awal sampai habis. Untuk pola bintang, `'*' * i` mencetak bintang rata kiri sebanyak `i` buah. Untuk deret aritmatika $a_n = a + (n-1)d$, cukup loop `for i in range(n):` lalu hitung `a + i * d`.",
        code: `# Hitung total cetak di nested loop (pola UAS #40):
count = 0
for i in range(1, 4):     # i = 1, 2, 3
    for j in range(i):    # j jalan 1x, lalu 2x, lalu 3x -> total 6x
        count += 1
print("Total cetak:", count)

# Pola bintang rata kiri (pola UAS #38):
for i in range(1, 4):
    print("*" * i)`,
        output: `Total cetak: 6
*
**
***`,
      },
    ],
    cheatSheet: [
      { term: "range(a, b, s)", detail: "Mulai di `a`, berhenti sebelum `b`, lompat `s`. Wajib `int`!" },
      { term: "while-else / for-else", detail: "100% valid! `else` jalan kalau loop selesai tanpa `break`." },
      { term: "break", detail: "Keluar total dari loop terdalam (blok `else` ikut dilewati)." },
      { term: "continue", detail: "Skip sisa iterasi saat ini, langsung cek kondisi loop lagi." },
      { term: "Sentinel loop", detail: "Cek `if x == -1: break` SEBELUM menambah ke akumulator." },
      { term: "Missing colon (:)", detail: "Header `while`, `for`, `if` tanpa `:` langsung `SyntaxError`." },
    ],
  },
  {
    id: "lists",
    issueNumber: "05",
    title: "Struktur Data: List & Slicing",
    subtitle: "Negative-step slicing, mutability, shallow copy, & sort(key=lambda)",
    examWeight: "~10% UAS",
    accentTag: "DATA STRUCTURES",
    summary:
      "List bersifat **mutable** (bisa diubah isinya). Di UAS, ada tiga topik favorit yang hampir pasti keluar: slicing mundur (step negatif), efek shallow copy pada nested list, dan sorting dengan `key=lambda`.",
    sections: [
      {
        heading: "1. Indexing Negatif & Method Mutasi Dasar",
        body: "Indeks positif mulai dari `0` (dari kiri), sedangkan indeks negatif mulai dari `-1` (elemen paling kanan). Method `.append(x)` menambah di akhir, `.pop(i)` menghapus dan mengembalikan elemen di indeks `i` (default terakhir).",
        code: `nums = [10, 20, 30, 40]
print(nums[-1])     # 40 (elemen terakhir)
nums.append(50)     # [10, 20, 30, 40, 50]
terhapus = nums.pop(0)  # hapus indeks 0 (10)
print(terhapus, nums)`,
        output: `40
10 [20, 30, 40, 50]`,
      },
      {
        heading: "2. Masterclass List Slicing (Termasuk Step Negatif!)",
        body: "Sintaksnya `list[start:stop:step]`. Ingat: `stop` SELALU eksklusif (tidak ikut diambil). Kalau `step` negatif, arah pembacaan berjalan dari KANAN ke KIRI, jadi `start` harus berada di sebelah kanan `stop`!",
        code: `data = [10, 20, 30, 40, 50, 60]
# Indeks:  0   1   2   3   4   5
# Negatif:-6  -5  -4  -3  -2  -1

print(data[1:5:2])    # indeks 1, 3 -> [20, 40]
print(data[4:1:-1])   # indeks 4, 3, 2 (stop di 1) -> [50, 40, 30]
print(data[-2:0:-2])  # indeks 4 (-2), 2 (stop di 0, 10 tdk ikut!) -> [50, 30]
print(data[-2::-2])   # stop kosong -> sampai ujung -> [50, 30, 10]`,
        output: `[20, 40]
[50, 40, 30]
[50, 30]
[50, 30, 10]`,
        trap: "Bedakan `data[-2:0:-2]` (berhenti sebelum indeks 0 -> `[50, 30]`) dengan `data[-2::-2]` (bablas sampai awal -> `[50, 30, 10]`).",
      },
      {
        heading: "3. Operator + vs Aliasing vs Shallow Copy (Jebakan Berat!)",
        body: "Ada tiga cara menyalin/menggabungkan list dengan perilaku memori berbeda:\n1) `b = a` (Aliasing): nunjuk list yang SAMA.\n2) `c = a + b` (Concatenation): bikin list BARU, independen dari `a` dan `b`.\n3) `b = list(a)` atau `a[:]` (Shallow Copy): bikin wadah luar baru, tapi nested list di dalamnya MASIH berbagi memori!",
        code: `# Kasus 1: Operator + bikin list baru (pola UAS #17)
l1 = [1, 2, 3]
l2 = [4, 5, 6]
gabung = l1 + l2
gabung[-1] = 100
l1.pop(0)
print("l1:", l1, "| gabung:", gabung)

# Kasus 2: Shallow copy pada nested list (pola UAS #32)
a = [1, [2, 3], 4]
b = list(a)      # Shallow copy!
b[0] = 100       # Aman, tidak ubah a[0]
b[1][0] = 99     # BOCOR! Ikut mengubah a[1][0]!
print("a:", a)`,
        output: `l1: [2, 3] | gabung: [1, 2, 3, 4, 5, 100]
a: [1, [99, 3], 4]`,
        trap: "Mengubah `b[0]` di shallow copy aman, tapi mengubah isi list di dalamnya (`b[1][0]`) akan langsung mengubah list aslinya juga!",
      },
      {
        heading: "4. Iterasi List & Pola Akumulator",
        body: "Cara paling bersih menjumlahkan atau menyaring elemen list adalah `for item in my_list:`. Bisa juga pakai `while` dengan indeks `i = 0` sampai `i < len(my_list)`.",
        code: `numbers = [5, 4, 3, 2, 1]
i = 0
while i < len(numbers):
    if numbers[i] % 2 == 0:
        print(numbers[i], end=" ")
    i += 1`,
        output: "4 2 ",
      },
      {
        heading: "5. Sorting List of Tuples dengan key=lambda",
        body: "Method `.sort()` mengurutkan list secara **in-place** (mengubah list aslinya dan mengembalikan `None`). Untuk mengurutkan list berisi tuple berdasarkan elemen tertentu, kirim fungsi kecil lewat parameter `key=`.",
        code: `data = [(1, 3), (4, 1), (2, 2)]

# Urutkan ascending berdasarkan elemen kedua (indeks 1):
data.sort(key=lambda x: x[1])
print(data)`,
        output: "[(4, 1), (2, 2), (1, 3)]",
        trap: "Jangan menulis `data = data.sort(...)`! Karena `.sort()` return `None`, variabel `data` malah bakal jadi `None`.",
      },
    ],
    cheatSheet: [
      { term: "data[-1]", detail: "Mengambil elemen paling belakang dari list." },
      { term: "a[start:stop:step]", detail: "`stop` eksklusif. Step negatif jalan mundur dari kanan ke kiri." },
      { term: "a + b", detail: "Menghasilkan list baru (mutasi `a` setelahnya tidak ngaruh)." },
      { term: "list(a) / a[:]", detail: "Shallow copy — nested list di dalamnya masih berbagi referensi!" },
      { term: "a.sort(key=lambda x: x[1])", detail: "Urutkan in-place berdasarkan elemen ke-2 tiap item." },
      { term: "a.pop(0)", detail: "Hapus elemen indeks 0 dan mengembalikan nilainya." },
    ],
  },
  {
    id: "tuples-dicts",
    issueNumber: "06",
    title: "Tuple & Dictionary",
    subtitle: "Immutability tuple, list di dalam tuple, .items()/.values(), & .update()",
    examWeight: "~12% UAS",
    accentTag: "COLLECTIONS",
    summary:
      "Tuple pakai kurung biasa `()` dan bersifat immutable, sedangkan Dictionary pakai kurung kurawal `{key: value}`. Dua jebakan terbesar bab ini: list yang ada di dalam tuple ternyata tetap bisa di-append, dan iterasi default dictionary cuma ngambil key-nya.",
    sections: [
      {
        heading: "1. Sifat Tuple & Cara Iterasi yang Valid",
        body: "Tuple dibuat dengan tanda kurung biasa `my_tuple = (10, 11, 12)`. Tuple mendukung indexing (`t[0]`), slicing, dan boleh berisi tipe data campuran, tapi elemennya tidak bisa diganti ulang (cocok untuk data read-only).",
        code: `numbers = (10, 11, 12)
print(numbers[1])  # 11

# Semua cara iterasi tuple di bawah ini VALID:
for number in numbers:
    pass
for i in numbers:
    pass
for i in list(numbers):
    pass
# YANG SALAH: for numbers in tuple:  ('tuple' itu tipe, bukan variabel!)`,
        output: "11",
      },
      {
        heading: "2. Prioritas + vs * di Tuple & Jebakan List di Dalam Tuple",
        body: "Pada tuple, operator pengulangan `*` selalu dievaluasi LEBIH DULU daripada penggabungan `+`. Dan ingat jebakan paling terkenal: meski tuple immutable, kalau salah satu elemennya adalah `list`, isi list itu TETAP BISA dimutasi!",
        code: `t1 = (1, 2, 3)
t2 = (3, 2, 1)
print(t1 + t2 * 2)      # t2*2 dulu -> baru digabung t1

# JEBAKAN UAS #5: list mutable di dalam tuple!
tup = (1, 2, [3, 4])
tup[2].append(5)        # VALID! Tidak TypeError!
print(tup)`,
        output: `(1, 2, 3, 3, 2, 1, 3, 2, 1)
(1, 2, [3, 4, 5])`,
        trap: "Yang dilarang itu mengganti referensi elemen tuple (`tup[2] = [3, 4, 5]`), sedangkan memodifikasi isi list di dalamnya (`tup[2].append(5)`) itu 100% boleh!",
      },
      {
        heading: "3. Dasar Dictionary & Nested Dictionary Access",
        body: "Dictionary menyimpan pasangan `key: value` dengan akses super cepat pakai key-nya. Jika value-nya berupa dictionary lagi (nested dict), cukup rangkai kurung sikunya dari luar ke dalam.",
        code: `data = {
    "a": 1,
    "b": {"x": 10, "y": 20}
}
print(data["b"]["y"])   # Masuk ke key "b" dulu, lalu key "y"`,
        output: "20",
      },
      {
        heading: "4. Iterasi Dictionary: Keys vs Values vs Items",
        body: "Ini sering banget keluar di UAS! Kalau kamu cuma nulis `for x in my_dict:`, yang keluar HANYA key-nya (bukan value). Pakai `.values()` untuk nilai, dan `.items()` untuk dapat `(key, value)` sekaligus.",
        code: `numb_dict = {"satu": 2, "dua": 3, "tiga": 4}

# 1. Default -> hanya KEYS
for k in numb_dict:
    print(k, end=" ")
print()

# 2. Jumlahkan semua VALUES
total = 0
for v in numb_dict.values():
    total += v
print("Total:", total)

# 3. Ambil KEY dan VALUE sekaligus
for k, v in numb_dict.items():
    print(f"{k}={v}", end=" ")`,
        output: `satu dua tiga 
Total: 9
satu=2 dua=3 tiga=4 `,
        trap: "`for k, v in my_dict:` (tanpa `.items()`) akan error `ValueError` saat unpacking!",
      },
      {
        heading: "5. Method .update() & Dict Bersarang (List + Tuple)",
        body: "Method `d1.update(d2)` menggabungkan isi `d2` ke dalam `d1`: key yang sama akan DITIMPA nilai baru dari `d2`, dan key yang belum ada akan ditambahkan. Hati-hati juga saat membungkus tuple di dalam list (`L = [D[2]]`) — itu membuat nested tuple!",
        code: `d1 = {"a": 1, "b": 2}
d2 = {"b": 3, "c": 4}
d1.update(d2)
print(d1)

# Pola UAS #35: membungkus tuple ke dalam list
D = {1: [1, 2, 3], 2: (4, 6, 8)}
D[1].append(4)
L = [D[2]]          # L = [(4, 6, 8)] -> list berisi 1 tuple!
L.append(10)        # L = [(4, 6, 8), 10]
D[2] = tuple(L)     # ((4, 6, 8), 10) -> nested tuple!
print(D[1], D[2])`,
        output: `{'a': 1, 'b': 3, 'c': 4}
[1, 2, 3, 4] ((4, 6, 8), 10)`,
        trap: "`[D[2]]` berbeda jauh dengan `list(D[2])`! `[D[2]]` membungkus seluruh tuple sebagai 1 elemen, bukan memecahnya.",
      },
    ],
    cheatSheet: [
      { term: "my_tuple = (10, 11, 12)", detail: "Sintaks tuple: kurung biasa `()` dan koma `,`." },
      { term: "tup[2].append(5)", detail: "Valid jika `tup[2]` adalah `list` (list tetap mutable!)." },
      { term: "t1 + t2 * 2", detail: "`*` dievaluasi lebih dulu daripada `+`." },
      { term: "for k in d:", detail: "Iterasi default dictionary hanya mengambil KEYS." },
      { term: "for k, v in d.items():", detail: "Cara standar mengambil key dan value bersamaan." },
      { term: "d1.update(d2)", detail: "Menimpa key duplikat dan menambah key baru ke `d1`." },
    ],
  },
  {
    id: "functions",
    issueNumber: "07",
    title: "Fungsi, Scope & Rekursi",
    subtitle: "Implicit None, mutable default trap, *args, lambda, scope, & rekursi",
    examWeight: "~12% UAS",
    accentTag: "FUNCTIONS",
    summary:
      "Bab ini penuh konsep inti Python yang sering jadi pembeda nilai A dan B: fungsi tanpa return yang menghasilkan `None`, jebakan `daftar=[]`, variabel lokal vs global, dan tracing fungsi rekursif.",
    sections: [
      {
        heading: "1. return vs print & Jebakan Implicit None",
        body: "`print()` hanya menampilkan teks ke layar tanpa mengirim nilai balik, sedangkan `return` mengirim nilai hasil fungsi ke pemanggilnya (dan langsung menghentikan eksekusi fungsi). Jika fungsi selesai tanpa menyentuh `return`, Python otomatis mengembalikan `None`.",
        code: `def hitung():
    return 5 + 5

print(hitung() + 10)    # 10 + 10 = 20

# JEBAKAN UAS #26: tidak masuk cabang if -> return None!
def max_val(a, b):
    if a > b:
        return a

print(max_val(5, 10))   # 5 > 10 False -> tidak ada return -> None!`,
        output: `20
None`,
        trap: "`print(max_val(5, 10))` tidak error dan tidak kosong — layar akan mencetak teks `None`!",
      },
      {
        heading: "2. Default Parameter & Jebakan Mutable Default (daftar=[])",
        body: "Parameter boleh punya nilai default (misal `def operasi(a, b, c=10):`). Tapi hati-hati kalau nilai default-nya berupa objek mutable seperti `list` (`daftar=[]`): di Python, list default itu dibuat SEKALI saat `def` didefinisikan, sehingga isinya terus menumpuk di pemanggilan berikutnya!",
        code: `# Default parameter normal:
def operasi(a, b, c=10):
    return (a + b) * c
print(operasi(2, 3))    # c otomatis = 10 -> 50

# JEBAKAN TERKENAL UAS #2: mutable default argument!
def tambah(item, daftar=[]):
    daftar.append(item)
    return daftar

print(tambah("A"))      # ['A']
print(tambah("B"))      # ['A', 'B'] <- list yang sama dipakai lagi!`,
        output: `50
['A']
['A', 'B']`,
        trap: "Panggilan kedua `tambah('B')` menghasilkan `['A', 'B']`, BUKAN `['B']`! (Cara aman di proyek nyata: pakai `daftar=None`).",
      },
      {
        heading: "3. Argumen Fleksibel (*args) & Lambda Function",
        body: "Parameter `*args` menampung berapa pun jumlah argumen posisional yang dikirim ke fungsi sebagai sebuah `tuple`. Sementara `lambda` adalah fungsi anonim satu baris (`lambda param: ekspresi`) yang cara panggilnya persis fungsi biasa.",
        code: `def jumlahkan(*args):
    # args bertipe tuple, misal (1, 2, 3, 4)
    return sum(args)

print(jumlahkan(1, 2, 3, 4))

pangkat = lambda a, b: a ** b
print(pangkat(5, 4))    # 5 pangkat 4 = 625`,
        output: `10
625`,
      },
      {
        heading: "4. Variable Scope: Local vs Global Shadowing",
        body: "Variabel yang di-assign di dalam fungsi secara default bersifat **lokal** (hanya hidup di dalam fungsi). Kalau namanya kebetulan sama dengan variabel global di luar, variabel lokal itu menutupi (shadow) variabel global tanpa mengubah nilai globalnya!",
        code: `x = 5

def change_x():
    x = 10          # Membuat variabel LOKAL baru, bukan ubah global!

change_x()
print(x)            # Global x tetap 5!

# Catatan: kalau parameter menerima LIST dan dimutasi pakai .append(),
# list aslinya IKUT berubah karena referensi objeknya sama:
def modify_list(lst):
    lst.append(10)
    return lst

my_list = [1, 2, 3]
print(modify_list(my_list))`,
        output: `5
[1, 2, 3, 10]`,
        trap: "Assign ulang variabel (`x = 10`) di fungsi TIDAK mengubah global `x`, tapi mutasi list (`lst.append(10)`) TETAP mengubah list aslinya!",
      },
      {
        heading: "5. Cara Santai Tracing Fungsi Rekursif",
        body: "Fungsi rekursif memanggil dirinya sendiri sampai menyentuh **base case** (kondisi berhenti). Saat tracing, jangan ditebak — tulis saja urutan panggilan dari atas ke bawah sampai base case, lalu hitung balik ke atas.",
        code: `# Contoh 1: Rekursi faktorial (pola UAS #13)
def fun(n):
    if n == 1:
        return 1
    return n * fun(n - 1)

# fun(4) = 4 * fun(3) = 4 * 3 * fun(2) = 4 * 3 * 2 * 1 = 24
print("Faktorial:", fun(4))

# Contoh 2: Accumulator recursion (pola UAS #7)
def rec(x, y):
    if x == 0:
        return y
    return rec(x - 1, x + y)

# rec(3, 2) -> rec(2, 5) -> rec(1, 7) -> rec(0, 8) -> 8
print("Accumulator:", rec(3, 2))`,
        output: `Faktorial: 24
Accumulator: 8`,
      },
    ],
    cheatSheet: [
      { term: "Implicit None", detail: "Fungsi yang berakhir tanpa menyentuh `return` otomatis return `None`." },
      { term: "daftar=[] default", detail: "List default dibuat sekali; mutasinya terbawa ke panggilan berikutnya." },
      { term: "*args", detail: "Menerima argumen posisional tak terbatas dalam bentuk `tuple`." },
      { term: "lambda a, b: a**b", detail: "Fungsi anonim 1 baris; dipanggil biasa seperti `pangkat(5, 4)`." },
      { term: "Local shadowing", detail: "Assign `x = 10` di dalam fungsi tidak mengubah global `x`." },
      { term: "Base case rekursi", detail: "Kondisi berhenti agar rekursi tidak jalan selamanya (`RecursionError`)." },
    ],
  },
  {
    id: "oop",
    issueNumber: "08",
    title: "Object-Oriented Programming (OOP)",
    subtitle: "Encapsulation, __init__ & self, Class vs Instance Attr, & Aliasing",
    examWeight: "~15% UAS",
    accentTag: "OBJECTS & CLASSES",
    summary:
      "OOP menyumbang sekitar 15% soal UAS — dan polanya sangat konsisten! Fokus utamanya: konsep Encapsulation, peran `__init__` dan `self`, perbedaan Class Attribute vs Instance Attribute, cara memanggil method, serta object aliasing.",
    sections: [
      {
        heading: "1. Konsep Inti OOP, Encapsulation & Instansiasi",
        body: "**Class** adalah cetakan (blueprint), sedangkan **Object / Instance** adalah benda nyata yang dibuat dari class tersebut. Konsep membungkus data (atribut) dan fungsi/perilaku (method) ke dalam satu unit class disebut **Encapsulation**. Di Python, membuat objek baru cukup memanggil nama class-nya seperti fungsi — TANPA keyword `new`!",
        code: `class Car:
    def __init__(self, brand):
        self.brand = brand

# Cara instansiasi yang benar di Python:
my_car = Car("Tesla")     # BENAR! (Jangan pakai 'new Car("Tesla")')
print(my_car.brand)`,
        output: "Tesla",
        trap: "Di soal pilihan ganda UAS, jebakan paling sering adalah `new Car('Tesla')` atau `create Car('Tesla')` — di Python tidak ada keyword `new`!",
      },
      {
        heading: "2. Constructor __init__ & Parameter self",
        body: "`__init__` (dua underscore di kiri dan kanan) adalah method khusus (constructor) yang **otomatis dipanggil** tepat saat objek baru dibuat. Parameter pertama `self` merujuk pada objek (instance) yang sedang aktif, sehingga atribut yang disimpan lewat `self.nama` menjadi milik spesifik objek tersebut.",
        code: `class Person:
    def __init__(self, name):   # Wajib ada self di parameter pertama!
        self.name = name        # Instance attribute

p1 = Person("Rina")
p2 = Person("Budi")
print(p1.name, p2.name)`,
        output: "Rina Budi",
        trap: "Perhatikan ejaan `__init__` (bukan `init`, `initialize`, atau `__initialize__`) dan pastikan `self` selalu ditulis sebagai parameter pertama method.",
      },
      {
        heading: "3. Class Attribute vs Instance Attribute (Langganan UAS!)",
        body: "**Class Attribute** ditulis langsung di dalam tubuh class dan DIBAGI BERSAMA oleh semua objek. **Instance Attribute** ditulis lewat `self.x` di dalam `__init__` dan unik untuk tiap objek. Kalau kamu melakukan `s1.os = 'HarmonyOS'`, Python membuat instance attribute baru KHUSUS di `s1` (menutupi class attribute) tanpa mengubah `s2` maupun class-nya.",
        code: `# Contoh 1: Shared counter di Class Attribute (pola UAS #28)
class A:
    angka = 0            # Class Attribute (shared!)
    def __init__(self):
        A.angka += 1

x, y, z = A(), A(), A()
print("x.angka:", x.angka)  # 3 (semua objek baca A.angka yang sama)

# Contoh 2: Override di satu instance (pola UAS #12)
class Smartphone:
    os = "Android"

s1, s2 = Smartphone(), Smartphone()
Smartphone.os = "iOS"       # Ubah class attribute -> s1 & s2 ikut lihat 'iOS'
s1.os = "HarmonyOS"         # Bikin instance attribute khusus di s1 saja!
print(s1.os, s2.os, Smartphone.os)`,
        output: `x.angka: 3
HarmonyOS iOS iOS`,
        trap: "Ingat: `Karyawan.kenaikan = 1.05` di luar `__init__` adalah **Class Variable**, sedangkan `self.gaji = gaji` di dalam `__init__` adalah **Instance Variable**.",
      },
      {
        heading: "4. Cara Memanggil Method: Bound vs Unbound",
        body: "Saat method didefinisikan sebagai `def tambah(self, x, y):`, Python otomatis mengisi `self` ketika kamu memanggil lewat objek (`obj.tambah(5, 3)`). Kamu juga BOLEH memanggil lewat nama class asal mengirim objeknya manual sebagai argumen pertama (`Hitung.tambah(obj, 5, 3)`).",
        code: `class Hitung:
    def tambah(self, x, y):
        return x + y

obj = Hitung()
print(obj.tambah(5, 3))           # VALID (bound method: obj otomatis jadi self)
print(Hitung.tambah(obj, 5, 3))   # VALID (unbound: obj dikirim manual ke self)
# Hitung.tambah(5, 3)             # ERROR TypeError! Kurang 1 argumen (y)`,
        output: `8
8`,
        trap: "Banyak yang mengira `Hitung.tambah(obj, 5, 3)` itu salah, padahal itu 100% VALID! Yang salah adalah `Hitung.tambah(5, 3)` karena `5` dianggap `self`, `3` dianggap `x`, dan `y` kosong.",
      },
      {
        heading: "5. Object Aliasing (k2 = k1) & Class + Modul math",
        body: "Menulis `k2 = k1` pada objek TIDAK membuat objek baru — `k1` dan `k2` merujuk ke objek yang sama persis di memori. Selain itu, method di dalam class sering digabung dengan modul standar seperti `math.pi` untuk menghitung luas permukaan atau volume.",
        code: `import math

class Kotak:
    def __init__(self, isi):
        self.isi = isi

k1 = Kotak(10)
k2 = k1          # Aliasing! Bukan copy objek baru
k2.isi = 20
print("k1.isi:", k1.isi)

class Ball:
    def __init__(self, r):
        self.r = r
    def surface_area(self):
        return 4 * math.pi * (self.r ** 2)
    def volume(self):
        return (4 / 3) * math.pi * (self.r ** 3)

b = Ball(5)
print(f"Luas: {b.surface_area():.1f}, Volume: {b.volume():.1f}")`,
        output: `k1.isi: 20
Luas: 314.2, Volume: 523.6`,
      },
    ],
    cheatSheet: [
      { term: "Encapsulation", detail: "Membungkus atribut (data) dan method (fungsi) dalam satu class." },
      { term: "Car('Tesla')", detail: "Instansiasi objek di Python TIDAK memakai keyword `new`." },
      { term: "__init__(self, ...)", detail: "Constructor yang otomatis dipanggil saat objek dibuat." },
      { term: "self", detail: "Merujuk pada instance objek yang sedang aktif." },
      { term: "Class vs Instance Attr", detail: "Class attr dishare semua objek; instance attr (`self.x`) unik per objek." },
      { term: "Hitung.tambah(5, 3)", detail: "Error! Harus `obj.tambah(5, 3)` atau `Hitung.tambah(obj, 5, 3)`." },
      { term: "k2 = k1", detail: "Object aliasing — mengubah `k2.isi` ikut mengubah `k1.isi`." },
    ],
  },
];
