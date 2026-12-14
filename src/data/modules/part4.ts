import { LearningModule } from "@/types/quiz";

export const PART4_MODULES: LearningModule[] = [
  {
    id: "functions",
    issueNumber: "07",
    title: "Fungsi, Scope & Rekursi",
    subtitle:
      "Anatomi fungsi, implicit None, mutable default trap, *args, lambda, scope, & tracing rekursi",
    examWeight: "~12% UAS",
    accentTag: "FUNCTIONS",
    readingMinutes: 13,
    summary:
      "Bab ini membedah cara kerja fungsi di balik layar yang sering jadi penentu nilai A di UAS: beda return vs print, implicit None, jebakan mutable default daftar=[], *args & lambda, variable scope, dan teknik tracing rekursi tanpa pusing.",
    introParagraphs: [
      "Kalau di bab-bab sebelumnya kode kita masih berjalan lurus dari atas ke bawah, mulai bab ini kita belajar membungkus logika ke dalam potongan-potongan rapi bernama fungsi. Tujuannya bukan cuma biar kode kelihatan pendek, tapi supaya satu perhitungan bisa dipakai berulang kali tanpa copy-paste dan lebih gampang dilacak kalau ada bug.",
      "Di UAS Berkom, soal bab fungsi jarang menanyakan definisi hafalan — justru yang sering keluar adalah perilaku halus Python di balik layar: fungsi yang lupa return sehingga mengembalikan None, parameter default berbentuk list yang isinya diam-diam menumpuk, variabel lokal yang menutupi global, sampai tracing rekursi langkah demi langkah. Begitu model mentalnya kebentuk, pola soalnya bakal terasa sangat konsisten.",
    ],
    sections: [
      {
        heading: "1. Anatomi Fungsi, Beda return vs print, & Implicit None",
        paragraphs: [
          "Sebuah fungsi di Python didefinisikan dengan kata kunci `def`, diikuti nama fungsi (biasanya `snake_case`), daftar parameter di dalam tanda kurung, dan titik dua `:`. Blok kode di dalam fungsi baru benar-benar dijalankan ketika fungsi tersebut dipanggil — bukan saat didefinisikan.",
          "Kesalahan konsep paling sering dialami pemula adalah menyamakan `print()` dengan `return`. Padahal tugas keduanya sangat berbeda: `print()` hanya menampilkan teks ke layar (efek samping visual) dan tidak mengirimkan nilai apa pun kembali ke pemanggil. Sebaliknya, `return` mengirimkan sebuah nilai hasil olahan ke tempat fungsi dipanggil sekaligus langsung menghentikan eksekusi fungsi di titik itu juga.",
          "Lalu apa yang terjadi kalau sebuah fungsi selesai dijalankan sampai baris terakhir tanpa pernah menyentuh kata kunci `return`? Python tidak error — Python otomatis mengembalikan nilai khusus bernama `None` (disebut **implicit None**). Kasus ini juga terjadi pada fungsi yang sebenarnya punya `return`, tapi `return`-nya ada di dalam cabang `if` yang kebetulan bernilai `False`!",
        ],
        analogy: {
          title: "Analogi: Layar Kasir vs Uang Kembalian",
          text: "`print()` itu seperti angka yang tampil di layar mesin kasir — kamu cuma bisa melihatnya, tapi gak bisa dimasukkan ke dompet untuk dipakai belanja lagi. Sedangkan `return` itu seperti uang kembalian sungguhan yang diserahkan kasir ke tanganmu sehingga bisa langsung kamu simpan ke variabel atau dipakai menghitung transaksi berikutnya.",
        },
        code: `def hitung():
    return 5 + 5

def cetak_saja():
    print(5 + 5)

# Hasil return bisa dipakai untuk operasi lanjut:
print("Pakai return:", hitung() + 10)

# cetak_saja() mencetak 10 ke layar, tapi mengembalikan None:
hasil = cetak_saja()
print("Nilai balik cetak_saja:", hasil)

# Pola jebakan UAS: tidak masuk cabang if -> implicit None!
def max_val(a, b):
    if a > b:
        return a

print("max_val(10, 5):", max_val(10, 5))
print("max_val(5, 10):", max_val(5, 10))`,
        codeCaption:
          "Perbandingan fungsi dengan return eksplisit, fungsi yang hanya print, dan fungsi bercabang tanpa else.",
        output: `Pakai return: 20
10
Nilai balik cetak_saja: None
max_val(10, 5): 10
max_val(5, 10): None`,
        traceTable: {
          headers: ["Panggilan", "Yang Tampil di Layar", "Nilai Return", "Keterangan"],
          rows: [
            ["hitung()", "(tidak ada)", "10", "Nilai 10 dikirim kembali, lalu ditambah 10 -> 20"],
            ["cetak_saja()", "10", "None", "Hanya print; tidak ada statement return"],
            ["max_val(10, 5)", "(tidak ada)", "10", "10 > 5 True -> menyentuh return a"],
            ["max_val(5, 10)", "(tidak ada)", "None", "5 > 10 False -> keluar fungsi tanpa return"],
          ],
        },
        wrongVsRight: {
          wrong: `def tambah(a, b):
    print(a + b)

total = tambah(3, 4) * 2  # TypeError! None * 2`,
          right: `def tambah(a, b):
    return a + b

total = tambah(3, 4) * 2  # Berhasil -> 14`,
          why: "Jika hasil fungsi akan diolah lagi (ditambah, dikali, disimpan ke list), wajib pakai `return`. Menggunakan `print()` membuat nilai baliknya `None`, sehingga operasi `None * 2` langsung memicu `TypeError`.",
        },
        trap: "Pada `print(max_val(5, 10))`, program tidak error dan juga tidak menghasilkan output kosong — layar akan benar-benar mencetak teks `None`!",
        quickCheck: {
          question:
            'Jika kita punya `def cek_genap(n):` yang isinya `if n % 2 == 0: return "Genap"`, apa yang tercetak saat kita jalankan `print(cek_genap(7))`?',
          answer:
            "`None`. Karena `7 % 2 == 0` bernilai `False`, Python melewati baris `return` dan mencapai akhir fungsi, sehingga otomatis mengembalikan `None` yang kemudian dicetak oleh `print()`.",
        },
      },
      {
        heading: "2. Default Parameter & Jebakan Mutable Default Argument (daftar=[])",
        paragraphs: [
          "Python mengizinkan kita memberi nilai bawaan (default) pada parameter, misalnya `def operasi(a, b, c=10):`. Jika pemanggil tidak mengirimkan argumen ketiga, Python otomatis memakai `10`; tapi jika pemanggil mengirim argumen ketiga seperti `operasi(2, 3, 2)`, nilai bawaan itu akan ditimpa. Aturan sintaksnya satu: semua parameter ber-default harus diletakkan di sebelah kanan parameter wajib.",
          "Nah, fitur yang kelihatannya manis ini menyimpan salah satu jebakan paling terkenal di dunia Python dan langganan keluar di UAS: **Mutable Default Argument**, contohnya `def tambah(item, daftar=[]):`. Banyak yang mengira setiap kali `tambah()` dipanggil tanpa argumen kedua, Python akan membuatkan list kosong `[]` yang baru.",
          "Kenyataannya tidak begitu! Di Python, nilai default dievaluasi **hanya satu kali**, yaitu tepat pada saat baris `def` didefinisikan — bukan saat fungsi dipanggil. Untuk tipe immutable seperti `int` atau `str` (`c=10`), hal ini aman-aman saja. Tapi untuk objek mutable seperti `list` atau `dict`, setiap pemanggilan fungsi yang memakai default akan mengakses dan memodifikasi **objek list yang sama persis di memori**, sehingga isinya terus menumpuk dari panggilan sebelumnya!",
        ],
        analogy: {
          title: "Analogi: Keranjang Belanja Bersama di Pintu Toko",
          text: "Menulis `daftar=[]` di header `def` itu ibarat toko yang cuma menaruh satu keranjang di pintu saat toko pertama kali buka. Setiap pelanggan yang datang tanpa bawa tas sendiri memakai keranjang yang sama itu, jadi barang belanjaan pelanggan pertama masih nongkrong di dalam ketika pelanggan kedua datang.",
        },
        code: `# 1. Default parameter normal (immutable -> aman)
def operasi(a, b, c=10):
    return (a + b) * c

print(operasi(2, 3))      # c pakai default 10 -> (2 + 3) * 10 = 50
print(operasi(2, 3, 2))   # c ditimpa 2 -> (2 + 3) * 2 = 10

# 2. Jebakan UAS: Mutable Default Argument!
def tambah(item, daftar=[]):
    daftar.append(item)
    return daftar

print(tambah("A"))        # Pakai list default -> ['A']
print(tambah("B"))        # Pakai list default YANG SAMA -> ['A', 'B']
print(tambah("C", []))    # Kirim list baru eksplisit -> ['C']
print(tambah("D"))        # Balik ke list default lagi -> ['A', 'B', 'D']`,
        codeCaption:
          "List default `daftar=[]` terus menyimpan elemen dari pemanggilan sebelumnya kecuali pemanggil mengirim list baru secara eksplisit.",
        output: `50
10
['A']
['A', 'B']
['C']
['A', 'B', 'D']`,
        traceTable: {
          headers: [
            "Panggilan",
            "List yang Dipakai",
            "Isi List Default di Memori",
            "Return Value",
          ],
          rows: [
            ["(saat def dijalankan)", "List default dibuat sekali", "[]", "-"],
            ['tambah("A")', "List default", "['A']", "['A']"],
            ['tambah("B")', "List default (sama!)", "['A', 'B']", "['A', 'B']"],
            ['tambah("C", [])', "List baru sementara", "['A', 'B'] (tidak tersentuh)", "['C']"],
            ['tambah("D")', "List default (sama!)", "['A', 'B', 'D']", "['A', 'B', 'D']"],
          ],
        },
        wrongVsRight: {
          wrong: `def tambah(item, daftar=[]):
    daftar.append(item)
    return daftar`,
          right: `def tambah(item, daftar=None):
    if daftar is None:
        daftar = []
    daftar.append(item)
    return daftar`,
          why: "Dengan menjadikan `None` sebagai default lalu membuat `daftar = []` di dalam tubuh fungsi, list kosong yang benar-benar baru akan diciptakan setiap kali fungsi dipanggil tanpa argumen kedua.",
        },
        trap: "Kalau di soal UAS kamu melihat `def tambah(item, daftar=[]):` lalu dipanggil dua kali `tambah('A')` dan `tambah('B')`, output panggilan kedua adalah `['A', 'B']`, BUKAN `['B']`!",
        quickCheck: {
          question:
            "Kalau `def catat(x, log=[]): log.append(x); return len(log)` dipanggil berturut-turut: `catat(10)`, `catat(20)`, `catat(30)`, berapa tiga angka yang dikembalikan?",
          answer:
            "`1`, lalu `2`, lalu `3` (bukan `1, 1, 1`). Karena `log` adalah list default yang sama di setiap panggilan, panjangnya bertambah terus menjadi 1, 2, dan 3.",
        },
      },
      {
        heading: "3. Argumen Fleksibel (*args) & Lambda Function",
        paragraphs: [
          "Kadang kita ingin menulis fungsi yang tidak membatasi berapa banyak angka atau data yang dikirim oleh pemanggil — misalnya fungsi `jumlahkan()` yang harus bisa dipanggil dengan 2 angka, 4 angka, atau bahkan 0 angka. Untuk kebutuhan itu, Python menyediakan sintaks `*args` (tanda bintang sebelum nama parameter).",
          "Di balik layar, tanda `*` menginstruksikan Python untuk mengumpulkan semua argumen posisional yang dikirim ke dalam sebuah **`tuple`**. Nama `args` sendiri sebenarnya hanya konvensi; kamu boleh menamainya `*angka` atau `*nilai`, yang penting tanda bintangnya ada. Karena bentuknya `tuple`, kamu bisa langsung meloopnya dengan `for` atau memasukkannya ke `sum(args)` dan `len(args)`.",
          "Di sisi lain, Python juga punya cara menulis fungsi mini satu baris tanpa perlu `def` dan tanpa nama resmi, yaitu **`lambda` function**. Formatnya `lambda parameter: ekspresi`. Ekspresi di sebelah kanan titik dua otomatis menjadi nilai kembaliannya, sehingga kamu tidak perlu (dan memang tidak boleh) menulis kata kunci `return`. `lambda` sering disimpan ke variabel seperti `pangkat = lambda a, b: a ** b` atau dikirim langsung ke `list.sort(key=...)`.",
        ],
        analogy: {
          title: "Analogi: Koper Elastis & Sticky Note",
          text: "`*args` itu seperti koper elastis yang muat berapa pun jumlah baju yang kamu masukkan lalu mengikatnya rapi jadi satu paket `tuple`. Sedangkan `lambda` seperti sticky note berisi satu rumus singkat yang langsung dipakai di tempat tanpa perlu bikin bab khusus lewat `def`.",
        },
        code: `# 1. *args menerima argumen posisional tak terbatas sebagai tuple
def jumlahkan(*args):
    print("Isi args:", args, "| Tipe:", type(args).__name__)
    return sum(args)

print("Total 1:", jumlahkan(1, 2, 3, 4))
print("Total 2:", jumlahkan(10, 25))

# 2. Lambda function untuk operasi satu baris
pangkat = lambda a, b: a ** b
print("5 pangkat 4:", pangkat(5, 4))

# Lambda juga sering dipakai sebagai key sorting
nilai_mhs = [("Andi", 82), ("Budi", 95), ("Citra", 78)]
nilai_mhs.sort(key=lambda item: item[1])
print("Urut nilai:", nilai_mhs)`,
        codeCaption:
          "Penggunaan `*args` yang membungkus argumen menjadi tuple, serta `lambda` untuk perhitungan cepat dan key sorting.",
        output: `Isi args: (1, 2, 3, 4) | Tipe: tuple
Total 1: 10
Isi args: (10, 25) | Tipe: tuple
Total 2: 35
5 pangkat 4: 625
Urut nilai: [('Citra', 78), ('Andi', 82), ('Budi', 95)]`,
        wrongVsRight: {
          wrong: `pangkat = lambda a, b: return a ** b  # SyntaxError!`,
          right: `pangkat = lambda a, b: a ** b`,
          why: "Di dalam `lambda`, hasil ekspresi di kanan `:` sudah otomatis di-return oleh Python. Menambahkan kata kunci `return` justru menyebabkan `SyntaxError`.",
        },
        trap: "Ingat dua hal: (1) `args` di dalam `def f(*args):` bertipe **`tuple`** (immutable, jadi tidak bisa `args.append()`), dan (2) pemanggilan fungsi `lambda` yang disimpan di variabel seperti `pangkat(5, 4)` sama persis dengan fungsi biasa.",
        quickCheck: {
          question:
            "Apa yang terjadi jika fungsi `def jumlahkan(*args): return sum(args)` dipanggil tanpa argumen sama sekali: `jumlahkan()`?",
          answer:
            "Tidak error! `args` akan berisi tuple kosong `()`, dan `sum(())` mengembalikan `0`.",
        },
      },
      {
        heading: "4. Variable Scope: Local vs Global Shadowing & Mutasi List",
        paragraphs: [
          "Setiap variabel punya wilayah kekuasaan yang disebut **scope**. Variabel yang dibuat di luar semua fungsi disebut **variabel global** dan bisa dibaca dari mana saja. Sebaliknya, variabel yang di-assign di dalam fungsi secara default adalah **variabel lokal** — ia hanya hidup selama fungsi itu berjalan, lalu lenyap begitu fungsi selesai.",
          "Masalah mulai menarik ketika nama variabel lokal di dalam fungsi kebetulan sama dengan variabel global di luar, misalnya `x = 5` di luar lalu `x = 10` di dalam fungsi. Di Python, menulis `x = 10` di dalam fungsi TIDAK mengubah variabel global `x`! Python malah menciptakan variabel lokal baru bernama `x` yang sementara menutupi (**shadowing**) global `x`. Begitu fungsi selesai, global `x` tetap utuh bernilai `5`.",
          "Sekarang bandingkan dengan mengirim sebuah `list` sebagai parameter lalu memanggil `lst.append(10)` di dalam fungsi. Kenapa kali ini `my_list` di luar fungsi ikut berubah? Jawabannya terletak pada perbedaan antara **assignment ulang (rebinding)** dan **mutasi objek**. Saat kamu memanggil `modify_list(my_list)`, parameter lokal `lst` menunjuk ke objek list yang sama di memori dengan `my_list`. Memanggil `.append(10)` memodifikasi isi objek yang ditunjuk bersama itu, sedangkan menulis `lst = [99, 100]` hanya memindahkan label lokal `lst` ke list baru tanpa menyentuh `my_list`!",
        ],
        analogy: {
          title: "Analogi: Papan Pengumuman vs Kunci Loker Bersama",
          text: "Variabel global `x = 5` seperti angka di papan pengumuman kampus, sedangkan `x = 10` di dalam fungsi seperti menulis angka 10 di buku catatan pribadimu — papan pengumumannya tidak ikut berubah. Namun saat kamu mengirim `my_list` ke fungsi, kamu menitipkan duplikat kunci loker aslimu; kalau fungsi memasukkan barang lewat `lst.append(10)`, isi lokermu yang asli ikut bertambah!",
        },
        code: `x = 5

def change_x():
    x = 10          # Membuat variabel LOKAL baru (shadowing), global x aman!
    print("Di dalam change_x, x =", x)

change_x()
print("Di luar fungsi, global x =", x)

def modify_list(lst):
    lst.append(10)  # Mutasi in-place pada objek list yang sama!

def rebind_list(lst):
    lst = [99, 100] # Hanya memindahkan label lokal lst ke list baru

my_list = [1, 2, 3]
modify_list(my_list)
print("Setelah modify_list:", my_list)

rebind_list(my_list)
print("Setelah rebind_list:", my_list)`,
        codeCaption:
          "Perbedaan shadowing variabel lokal (`x = 10`), mutasi list (`lst.append(10)`), dan rebinding parameter (`lst = [99, 100]`).",
        output: `Di dalam change_x, x = 10
Di luar fungsi, global x = 5
Setelah modify_list: [1, 2, 3, 10]
Setelah rebind_list: [1, 2, 3, 10]`,
        traceTable: {
          headers: ["Langkah", "Global x", "Local x", "Global my_list", "Local lst"],
          rows: [
            ["Awal program", "5", "(tidak ada)", "[1, 2, 3]", "(tidak ada)"],
            ["Masuk change_x()", "5", "10 (baru)", "[1, 2, 3]", "(tidak ada)"],
            ["Keluar change_x()", "5 (utuh)", "(dihapus)", "[1, 2, 3]", "(tidak ada)"],
            ["modify_list(my_list)", "5", "-", "[1, 2, 3, 10]", "nunjuk objek sama"],
            ["rebind_list(my_list)", "5", "-", "[1, 2, 3, 10]", "[99, 100] (objek baru)"],
          ],
        },
        wrongVsRight: {
          wrong: `x = 5
def naikkan():
    x = x + 1   # UnboundLocalError! Python anggap x lokal tapi belum ada nilai`,
          right: `x = 5
def naikkan(nilai):
    return nilai + 1

x = naikkan(x)  # Cara bersih & aman -> x menjadi 6`,
          why: "Jika ada assignment `x = ...` di dalam fungsi, Python menganggap `x` sebagai variabel lokal di seluruh fungsi itu. Membaca `x` sebelum diisi memicu `UnboundLocalError`. Lebih bersih kirim lewat parameter lalu `return` nilai barunya (atau gunakan `global x` jika benar-benar terpaksa).",
        },
        trap: "Pegang aturan emas ini saat UAS: assignment ulang (`x = 10` atau `lst = [0]`) di dalam fungsi TIDAK mengubah variabel luar, tetapi mutasi method (`lst.append(10)`, `lst.pop()`, `lst[0] = 99`) PASTI mengubah list aslinya di luar fungsi!",
        quickCheck: {
          question:
            "Apa output dari kode ini: `data = [2, 4]; def ubah(a): a[0] = 99; a = [0]; ubah(data); print(data)`?",
          answer:
            "`[99, 4]`. Baris `a[0] = 99` memutasi list asli `data` terlebih dahulu menjadi `[99, 4]`. Baris `a = [0]` setelahnya hanya memindahkan label lokal `a` ke list baru tanpa menghapus perubahan sebelumnya.",
        },
      },
      {
        heading: "5. Cara Santai Tracing Rekursi: Base Case, Call Stack, & Accumulator",
        paragraphs: [
          "Rekursi adalah teknik di mana sebuah fungsi memanggil dirinya sendiri untuk memecah masalah besar menjadi sub-masalah yang lebih kecil. Supaya tidak berjalan tanpa akhir (yang memicu `RecursionError: maximum recursion depth exceeded`), setiap fungsi rekursif WAJIB punya dua bagian: **base case** (kondisi berhenti yang langsung mengembalikan jawaban tanpa memanggil diri sendiri) dan **recursive case** (panggilan ulang yang argumennya selalu bergerak makin dekat ke base case).",
          "Saat menghadapi soal tracing rekursi di UAS, jangan pernah mencoba menebak hasilnya di kepala. Tuliskan alur panggilannya baris per baris seperti tumpukan (**call stack**): turun terus ke bawah sampai menyentuh base case, lalu hitung balik ke atas satu per satu.",
          "Ada dua pola rekursi yang paling sering muncul di UAS Berkom. Pertama, **rekursi klasik** seperti faktorial `fun(4)`: perkalian `n * fun(n - 1)` baru bisa dihitung saat perjalanan **pulang ke atas** setelah `fun(1)` mengembalikan `1`. Kedua, **accumulator recursion** seperti `Fun(x, y)`: hasil sementara sudah diakumulasikan ke parameter kedua `y` saat perjalanan **turun ke bawah**, sehingga begitu `x == 0`, nilai `y` langsung menjadi jawaban akhir!",
        ],
        analogy: {
          title: "Analogi: Tumpukan Piring (Call Stack)",
          text: "Setiap kali fungsi memanggil dirinya sendiri, bayangkan kamu menaruh satu piring baru di atas tumpukan sambil menempelkan catatan hitungannya. Kamu baru bisa mulai membereskan hitungan dari piring paling atas begitu base case tercapai, lalu turun satu per satu sampai piring paling bawah selesai.",
        },
        code: `# Pola 1: Rekursi Faktorial (hitung saat balik ke atas)
def fun(n):
    if n == 1:          # Base case
        return 1
    return n * fun(n - 1)  # Recursive case

print("Faktorial fun(4):", fun(4))

# Pola 2: Accumulator Recursion (pola UAS klasik!)
def Fun(x, y):
    if x == 0:          # Base case
        return y
    return Fun(x - 1, x + y)

print("Accumulator Fun(3, 2):", Fun(3, 2))`,
        codeCaption:
          "Dua pola rekursi favorit UAS: faktorial `fun(4)` dan accumulator recursion `Fun(3, 2)`.",
        output: `Faktorial fun(4): 24
Accumulator Fun(3, 2): 8`,
        traceTable: {
          headers: ["Pola & Langkah", "Panggilan Fungsi", "Cek Base Case", "Aksi / Nilai Balik"],
          rows: [
            ["Faktorial #1", "fun(4)", "4 == 1? False", "tunggu 4 * fun(3)"],
            ["Faktorial #2", "fun(3)", "3 == 1? False", "tunggu 3 * fun(2)"],
            ["Faktorial #3", "fun(2)", "2 == 1? False", "tunggu 2 * fun(1)"],
            ["Faktorial #4", "fun(1)", "1 == 1? True", "return 1 -> balik: 2*1=2 -> 3*2=6 -> 4*6=24"],
            ["Accumulator #1", "Fun(3, 2)", "3 == 0? False", "panggil Fun(3 - 1, 3 + 2) = Fun(2, 5)"],
            ["Accumulator #2", "Fun(2, 5)", "2 == 0? False", "panggil Fun(2 - 1, 2 + 5) = Fun(1, 7)"],
            ["Accumulator #3", "Fun(1, 7)", "1 == 0? False", "panggil Fun(1 - 1, 1 + 7) = Fun(0, 8)"],
            ["Accumulator #4", "Fun(0, 8)", "0 == 0? True", "return y -> 8 (langsung selesai!)"],
          ],
        },
        wrongVsRight: {
          wrong: `def fun(n):
    # Lupa base case!
    return n * fun(n - 1)  # Jalan terus -> RecursionError`,
          right: `def fun(n):
    if n == 1:
        return 1
    return n * fun(n - 1)`,
          why: "Tanpa base case yang pasti tercapai, call stack akan penuh hingga melewati batas kedalaman rekursi Python dan melempar `RecursionError`.",
        },
        trap: "Saat tracing `Fun(x - 1, x + y)`, selalu gunakan nilai `x` yang LAMA (sebelum dikurangi 1) untuk menghitung `x + y`! Dari `Fun(3, 2)`, argumen keduanya adalah `3 + 2 = 5`, bukan `2 + 2 = 4`.",
        quickCheck: {
          question:
            "Dengan fungsi accumulator `Fun(x, y)` yang sama, berapakah hasil dari `Fun(4, 1)`?",
          answer:
            "`11`. Urutannya: `Fun(4, 1) -> Fun(3, 5) -> Fun(2, 8) -> Fun(1, 10) -> Fun(0, 11) -> 11`.",
        },
      },
    ],
    cheatSheet: [
      {
        term: "return vs print",
        detail: "`print` hanya tampil ke layar; `return` kirim nilai balik & hentikan fungsi.",
      },
      {
        term: "Implicit None",
        detail: "Fungsi yang berakhir tanpa menyentuh `return` otomatis mengembalikan `None`.",
      },
      {
        term: "daftar=[] default",
        detail: "List default dibuat sekali saat `def`; isinya menumpuk lintas pemanggilan.",
      },
      {
        term: "*args",
        detail: "Menampung argumen posisional tak terbatas dalam bentuk `tuple`.",
      },
      {
        term: "lambda a, b: a ** b",
        detail: "Fungsi anonim 1 baris tanpa kata kunci `return`; dipanggil seperti fungsi biasa.",
      },
      {
        term: "Local shadowing",
        detail: "Assign `x = 10` di dalam fungsi tidak mengubah global `x`, tapi `lst.append()` mengubah list asli.",
      },
      {
        term: "Base case rekursi",
        detail: "Kondisi berhenti wajib agar tidak terjadi `RecursionError`; trace pakai call stack.",
      },
    ],
  },
  {
    id: "oop",
    issueNumber: "08",
    title: "Object-Oriented Programming (OOP)",
    subtitle:
      "Class & object, encapsulation, __init__ & self, class vs instance attribute, bound vs unbound method, & aliasing",
    examWeight: "~15% UAS",
    accentTag: "OBJECTS & CLASSES",
    readingMinutes: 14,
    summary:
      "OOP menyumbang sekitar 15% soal UAS dengan pola yang sangat terstruktur: konsep Encapsulation, instansiasi tanpa new, peran __init__ & self, duel Class Attribute vs Instance Attribute, bound vs unbound method, hingga object aliasing dan integrasi modul math.",
    introParagraphs: [
      "Bayangkan kamu diminta membuat program manajemen 500 mahasiswa, di mana tiap mahasiswa punya nama, NIM, nilai, dan cara menghitung IPK. Kalau semuanya disimpan pakai variabel atau list terpisah, kodenya cepat sekali jadi berantakan. Object-Oriented Programming (OOP) hadir untuk merapikan itu dengan mengelompokkan data dan perilaku yang saling berkaitan ke dalam satu cetakan bernama **Class**.",
      "Kabar baiknya buat persiapan UAS Berkom: meski porsi OOP cukup besar (~15%), jenis soalnya sangat konsisten dari tahun ke tahun. Asal kamu paham cara Python menyimpan atribut di Class vs Instance, mengerti apa yang sebenarnya diisi ke parameter `self`, dan jeli soal referensi memori, bab ini bakal jadi salah satu lumbung poin termudah di ujian.",
    ],
    sections: [
      {
        heading: "1. Mental Model OOP: Class, Object, Encapsulation & Instansiasi",
        paragraphs: [
          "Dua istilah pondasi OOP yang wajib nempel di luar kepala adalah **Class** dan **Object** (sering juga disebut **Instance**). Class adalah cetak biru atau rancangan yang mendefinisikan data apa saja (**atribut**) dan aksi apa saja (**method**) yang dimiliki suatu entitas. Sedangkan Object adalah benda nyata yang diciptakan berdasarkan rancangan Class tersebut. Menurut konvensi Python, nama Class ditulis dalam `PascalCase` (huruf awal kapital, misalnya `Car` atau `BankAccount`).",
          "Prinsip membungkus data (atribut) dan fungsi yang mengolah data tersebut (method) ke dalam satu unit Class disebut **Encapsulation** (enkapsulasi). Dengan enkapsulasi, setiap objek bertanggung jawab atas datanya sendiri sehingga struktur program lebih rapi, modular, dan terlindungi dari modifikasi sembarangan.",
          "Hal penting yang sering jadi jebakan mahasiswa yang pernah belajar Java, C++, atau JavaScript: di Python, membuat objek baru (instansiasi) **TIDAK memakai kata kunci `new`**! Kamu cukup memanggil nama class-nya seperti memanggil fungsi biasa, misalnya `my_car = Car(\"Tesla\")`.",
        ],
        analogy: {
          title: "Analogi: Denah Rumah vs Rumah Nyata",
          text: "Class `Car` itu seperti cetak biru mobil di pabrik: ia cuma menjelaskan bahwa setiap mobil punya atribut `brand` dan kemampuan `klakson()`. Ketika kamu menulis `c1 = Car('Tesla')` dan `c2 = Car('Honda')`, pabrik mencetak dua mobil fisik yang terpisah di memori — masing-masing punya merek sendiri meskipun lahir dari cetak biru yang sama.",
        },
        code: `class Car:
    def __init__(self, brand, year):
        self.brand = brand
        self.year = year

    def info(self):
        return f"{self.brand} ({self.year})"

# Instansiasi di Python: langsung panggil nama Class (TANPA 'new')
car1 = Car("Tesla", 2024)
car2 = Car("Honda", 2022)

print(car1.brand)
print(car1.info())
print(car2.info())`,
        codeCaption:
          "Definisi class `Car` yang membungkus data (`brand`, `year`) dan perilaku (`info`), lalu diinstansiasi tanpa keyword `new`.",
        output: `Tesla
Tesla (2024)
Honda (2022)`,
        wrongVsRight: {
          wrong: `my_car = new Car("Tesla", 2024)  # SyntaxError di Python!`,
          right: `my_car = Car("Tesla", 2024)`,
          why: "Python tidak memiliki kata kunci `new` maupun `create`. Instansiasi objek selalu dilakukan dengan memanggil nama class diikuti tanda kurung berisi argumen untuk `__init__`.",
        },
        trap: "Di soal pilihan ganda UAS, opsi pengecoh klasik untuk cara membuat objek adalah `new Car('Tesla')` atau `Car.new('Tesla')`. Langsung coret semua opsi yang memakai kata `new`!",
        quickCheck: {
          question:
            "Apa nama konsep OOP yang merujuk pada pembungkusan data (atribut) dan fungsi (method) ke dalam satu unit class?",
          answer:
            "**Encapsulation** (enkapsulasi).",
        },
      },
      {
        heading: "2. Constructor __init__(self, ...) & Peran Nyata Parameter self",
        paragraphs: [
          "Method khusus `__init__` (diawali dua underscore dan diakhiri dua underscore, sering dibaca *dunder init*) adalah **constructor** atau initializer di Python. Kamu tidak perlu memanggilnya secara manual: begitu kamu menulis `p1 = Person(\"Rina\")`, Python otomatis membuat objek kosong baru di memori lalu langsung menjalankan `__init__` untuk mengisi atribut awalnya.",
          "Kenapa setiap method instance di Python selalu punya parameter pertama bernama `self`? Bayangkan ada dua objek `p1` dan `p2` yang lahir dari class `Person` yang sama. Keduanya berbagi kode method yang sama di dalam class. Parameter `self` adalah penunjuk yang memberitahu Python **objek mana yang sedang aktif diproses saat ini**.",
          "Saat kamu memanggil `Person(\"Rina\")`, Python diam-diam mengirimkan objek `p1` ke parameter `self`, sedangkan `\"Rina\"` masuk ke parameter `name`. Baris `self.name = name` inilah yang menempelkan data `\"Rina\"` secara permanen ke objek `p1`. Kalau kamu lupa menulis `self.` dan cuma menulis `name = name`, nilai itu hanya jadi variabel lokal biasa yang langsung lenyap begitu `__init__` selesai!",
        ],
        analogy: {
          title: "Analogi: Kata 'Saya' di Formulir Pendaftaran",
          text: "`__init__` adalah formulir pendaftaran mahasiswa baru, sedangkan `self` adalah kata ganti 'Saya' di formulir itu. Ketika Rina menulis `self.name = 'Rina'`, data itu masuk ke berkas milik Rina sendiri — tidak tercampur dengan berkas milik Budi yang juga mengisi formulir yang sama.",
        },
        code: `class Person:
    def __init__(self, name, major):
        self.name = name        # Menempel sebagai instance attribute
        self.major = major

    def sapa(self):
        return f"Halo, saya {self.name} dari {self.major}"

p1 = Person("Rina", "Teknik Elektro")
p2 = Person("Budi", "Sistem Informasi")

print(p1.sapa())
print(p2.sapa())`,
        codeCaption:
          "`__init__` otomatis berjalan saat objek dibuat, dan `self` memastikan atribut `name` & `major` tersimpan di objek masing-masing.",
        output: `Halo, saya Rina dari Teknik Elektro
Halo, saya Budi dari Sistem Informasi`,
        traceTable: {
          headers: ["Ekspresi", "Objek self", "Argumen Lain", "Atribut yang Terbentuk"],
          rows: [
            ['p1 = Person("Rina", "Teknik Elektro")', "objek p1", 'name="Rina", major="Teknik Elektro"', 'p1.name="Rina", p1.major="Teknik Elektro"'],
            ['p2 = Person("Budi", "Sistem Informasi")', "objek p2", 'name="Budi", major="Sistem Informasi"', 'p2.name="Budi", p2.major="Sistem Informasi"'],
            ["p1.sapa()", "objek p1", "(tidak ada)", 'membaca p1.name & p1.major'],
          ],
        },
        wrongVsRight: {
          wrong: `class Person:
    def init(self, name):   # Salah ejaan! Bukan __init__
        name = name         # Lupa self.! Tidak tersimpan di objek`,
          right: `class Person:
    def __init__(self, name):
        self.name = name`,
          why: "Constructor wajib dieja persis `__init__` (dua underscore di kiri dan kanan), dan atribut wajib ditempelkan menggunakan `self.nama_atribut` agar bisa diakses setelah `__init__` selesai.",
        },
        trap: "Hati-hati pada soal spot-bug atau pilihan ganda: `_init_` (1 underscore), `init`, atau `__initialize__` BUKAN constructor Python sehingga tidak akan dipanggil otomatis saat instansiasi!",
        quickCheck: {
          question:
            "Kalau di dalam `def __init__(self, harga):` kita menulis `harga = harga` tanpa `self.`, apa yang terjadi saat kita mencetak `item.harga`?",
          answer:
            "Program melempar `AttributeError`, karena `harga` hanya menjadi variabel lokal sementara di dalam `__init__` dan tidak pernah disimpan sebagai atribut milik objek `self`.",
        },
      },
      {
        heading: "3. Class Attribute vs Instance Attribute: Shared Counter & Lookup Order",
        paragraphs: [
          "Ini adalah salah satu topik paling sering muncul dan paling banyak memakan korban di UAS OOP! Di Python, atribut terbagi menjadi dua jenis berdasarkan tempat penyimpanannya: **Class Attribute** dan **Instance Attribute**.",
          "**Class Attribute** ditulis langsung di dalam tubuh class (di luar `__init__`, tanpa `self.`), misalnya `angka = 0` atau `os = \"Android\"`. Atribut ini disimpan di class dan **dibagi bersama (shared)** oleh semua objek yang lahir dari class tersebut. Pola ini sering dipakai untuk membuat penghitung jumlah objek (shared counter): setiap kali `__init__` jalan, ia menaikkan `A.angka += 1`.",
          "Sebaliknya, **Instance Attribute** dibuat melalui `self.nama_atribut = nilai` dan bersifat **unik untuk setiap objek** (misalnya `self.gaji = gaji`). Nah, rahasia membaca soal UAS ada pada **urutan pencarian atribut (lookup order)** Python: ketika kamu membaca `s1.os`, Python mengecek apakah `s1` punya atribut `os` sendiri terlebih dahulu. Kalau belum ada, baru Python naik melihat ke class `Smartphone.os`.",
          "Konsekuensinya sangat penting: saat kamu mengubah `Smartphone.os = \"iOS\"`, baik `s1.os` maupun `s2.os` langsung ikut melihat `\"iOS\"` karena keduanya masih meminjam dari class. Namun ketika kamu menulis `s1.os = \"HarmonyOS\"`, Python TIDAK mengubah class attribute — Python malah membuatkan **instance attribute baru khusus milik `s1`** yang menutupi class attribute, sehingga `s2.os` dan `Smartphone.os` tetap `\"iOS\"`!",
        ],
        analogy: {
          title: "Analogi: Papan Tulis Kelas vs Buku Catatan Pribadi",
          text: "Class attribute (`Smartphone.os`) seperti papan tulis di depan kelas: kalau dosen mengganti tulisan di papan jadi 'iOS', semua mahasiswa (`s1` dan `s2`) ikut melihat 'iOS'. Tapi kalau `s1` menulis 'HarmonyOS' di buku catatannya sendiri (`s1.os = 'HarmonyOS'`), papan tulis di depan dan buku milik `s2` tidak ikut berubah sama sekali.",
        },
        code: `# Contoh 1: Shared counter dengan Class Attribute (pola UAS)
class A:
    angka = 0               # Class attribute (shared oleh semua objek)
    def __init__(self):
        A.angka += 1

x = A()
y = A()
z = A()
print("x.angka:", x.angka, "| A.angka:", A.angka)

# Contoh 2: Lookup order & override di satu instance (pola UAS)
class Smartphone:
    os = "Android"          # Class attribute

s1 = Smartphone()
s2 = Smartphone()

Smartphone.os = "iOS"       # Ubah di Class -> s1 & s2 ikut lihat 'iOS'
s1.os = "HarmonyOS"         # Bikin instance attribute khusus di s1 saja!

print(s1.os, s2.os, Smartphone.os)`,
        codeCaption:
          "Shared counter `A.angka += 1` dan perbedaan mengubah atribut lewat Class (`Smartphone.os`) vs lewat satu instance (`s1.os`).",
        output: `x.angka: 3 | A.angka: 3
HarmonyOS iOS iOS`,
        traceTable: {
          headers: [
            "Baris Kode",
            "Smartphone.os (Class)",
            "Atribut Pribadi s1",
            "Atribut Pribadi s2",
            "Hasil s1.os / s2.os",
          ],
          rows: [
            ["s1, s2 = Smartphone(), Smartphone()", '"Android"', "(kosong)", "(kosong)", "Android / Android"],
            ['Smartphone.os = "iOS"', '"iOS"', "(kosong)", "(kosong)", "iOS / iOS"],
            ['s1.os = "HarmonyOS"', '"iOS"', 'os = "HarmonyOS"', "(kosong)", "HarmonyOS / iOS"],
          ],
        },
        wrongVsRight: {
          wrong: `class A:
    angka = 0
    def __init__(self):
        self.angka += 1  # Salah! Cuma bikin instance attr = 1 di tiap objek`,
          right: `class A:
    angka = 0
    def __init__(self):
        A.angka += 1     # Benar! Menaikkan class attribute bersama`,
          why: "Menulis `self.angka += 1` membaca `A.angka` (0), menambah 1, lalu menyimpannya sebagai atribut pribadi `self.angka = 1` di tiap objek, sehingga `A.angka` tetap 0 dan setiap objek hanya punya nilai `1`.",
        },
        trap: "Bedakan tegas di soal teori UAS: variabel di tubuh class seperti `kenaikan = 1.05` adalah **Class Attribute**, sedangkan yang dibuat lewat `self.gaji = gaji` di dalam `__init__` adalah **Instance Attribute**. Dan setelah `s1.os = 'HarmonyOS'`, mengubah `Smartphone.os` lagi tidak akan memengaruhi `s1.os`!",
        quickCheck: {
          question:
            "Pada contoh `class A` di atas, setelah `x, y, z = A(), A(), A()`, berapa nilai `x.angka`? Apakah `1` (karena `x` objek pertama) atau `3`?",
          answer:
            "`3`! Karena `angka` adalah class attribute yang dibagi bersama, `x`, `y`, dan `z` semuanya membaca variabel `A.angka` yang sama, yang sudah dinaikkan 3 kali menjadi `3`.",
        },
      },
      {
        heading: "4. Memanggil Method: Bound vs Unbound & Jebakan TypeError",
        paragraphs: [
          "Ketika kamu mendefinisikan `def tambah(self, x, y):` di dalam `class Hitung`, sebenarnya ada 3 parameter: `self`, `x`, dan `y`. Lalu kenapa saat memanggil `obj.tambah(5, 3)` kita hanya mengirim 2 argumen dan tidak error?",
          "Alasannya adalah mekanisme **bound method**. Begitu kamu mengakses method lewat sebuah objek (`obj.tambah`), Python otomatis mengikat objek `obj` tersebut sebagai argumen pertama (`self`), lalu mengisi `5` ke `x` dan `3` ke `y`. Sebenarnya, `obj.tambah(5, 3)` hanyalah bentuk singkat (syntactic sugar) dari pemanggilan **unbound method** lewat nama class sambil mengirim objeknya secara manual: `Hitung.tambah(obj, 5, 3)`.",
          "Nah, masalah baru muncul kalau kamu memanggil lewat nama class TANPA menyertakan objeknya: `Hitung.tambah(5, 3)`. Karena tidak ada objek yang diikat otomatis, Python mengira `5` adalah `self` dan `3` adalah `x`, sehingga parameter `y` tidak kebagian nilai sama sekali. Akibatnya Python langsung melempar **`TypeError: Hitung.tambah() missing 1 required positional argument: 'y'`**!",
        ],
        analogy: {
          title: "Analogi: Tombol Lift vs Telepon Operator",
          text: "Memanggil `obj.tambah(5, 3)` seperti menekan tombol lift di lantai tempatmu berdiri — sistem otomatis tahu posisimu sebagai `self`. Memanggil `Hitung.tambah(obj, 5, 3)` seperti menelepon operator dan menyebut lengkap: 'Saya di objek `obj`, proses 5 dan 3.' Keduanya sah, tapi kalau kamu lupa menyebut `obj` (`Hitung.tambah(5, 3)`), operatornya bingung karena angka `5` malah dikira posisimu!",
        },
        code: `class Hitung:
    def tambah(self, x, y):
        return x + y

obj = Hitung()

# 1. Bound method (paling umum) -> obj otomatis masuk ke self
print("Bound  :", obj.tambah(5, 3))

# 2. Unbound method -> obj dikirim manual ke self (100% VALID!)
print("Unbound:", Hitung.tambah(obj, 5, 3))

# 3. Salah -> 5 masuk ke self, 3 masuk ke x, y kosong -> TypeError!
# print(Hitung.tambah(5, 3))`,
        codeCaption:
          "Cara valid memanggil method lewat instance (bound) maupun lewat nama class dengan menyertakan objek (unbound).",
        output: `Bound  : 8
Unbound: 8`,
        traceTable: {
          headers: ["Cara Pemanggilan", "Isi self", "Isi x", "Isi y", "Status / Hasil"],
          rows: [
            ["obj.tambah(5, 3)", "obj (otomatis)", "5", "3", "Valid -> 8"],
            ["Hitung.tambah(obj, 5, 3)", "obj (manual)", "5", "3", "Valid -> 8"],
            ["Hitung.tambah(5, 3)", "5 (salah!)", "3", "(kosong!)", "TypeError: missing 'y'"],
          ],
        },
        wrongVsRight: {
          wrong: `Hitung.tambah(5, 3)  # TypeError! Kurang argumen untuk self`,
          right: `obj.tambah(5, 3)     # atau Hitung.tambah(obj, 5, 3)`,
          why: "Method instance selalu membutuhkan objek untuk mengisi parameter `self`. Panggil lewat objek (`obj.tambah(5, 3)`) agar `self` terisi otomatis, atau kirimkan `obj` secara eksplisit di argumen pertama jika memanggil lewat nama class.",
        },
        trap: "Banyak peserta UAS terkecoh mengira `Hitung.tambah(obj, 5, 3)` itu salah sintaks! Padahal cara itu 100% valid dan menghasilkan output yang sama persis dengan `obj.tambah(5, 3)`. Yang error adalah `Hitung.tambah(5, 3)`.",
        quickCheck: {
          question:
            'Jika ada `class Sapa:` dengan `def halo(self, nama): return f"Halo {nama}"` dan `s = Sapa()`, apakah `Sapa.halo(s, "Dina")` valid? Apa hasilnya?',
          answer:
            "Ya, 100% valid! Objek `s` masuk ke `self` dan `\"Dina\"` masuk ke `nama`, sehingga hasilnya `\"Halo Dina\"`.",
        },
      },
      {
        heading: "5. Object Reference Aliasing (k2 = k1) & Class + Modul math",
        paragraphs: [
          "Sama seperti `list`, objek buatan kita dari sebuah class bersifat **mutable** dan variabel hanya menyimpan **referensi (alamat memori)** menuju objek tersebut. Jadi, ketika kamu menulis `k2 = k1`, Python TIDAK membuat salinan objek `Kotak` yang kedua. Variabel `k1` dan `k2` kini menjadi alias yang menunjuk ke **satu objek yang sama persis di memori**.",
          "Akibatnya sangat langsung: kalau kamu mengubah atribut lewat `k2.isi = 20`, lalu kamu mencetak `k1.isi`, nilainya ikut berubah menjadi `20`! Kamu bahkan bisa membuktikannya dengan operator identitas `k1 is k2` yang menghasilkan `True`. Perubahan hanya terpisah jika `k2` benar-benar dibuat sebagai objek baru lewat `k2 = Kotak(10)`.",
          "Di bagian coding UAS, class OOP juga sering dipadukan dengan modul standar Python seperti **`math`** (misalnya `math.pi`) untuk memodelkan bangun ruang. Contoh klasiknya adalah `class Ball` dengan atribut jari-jari `self.r` serta dua method: `surface_area()` memakai rumus 4 * pi * r^2 dan `volume()` memakai rumus (4 / 3) * pi * r^3. Kuncinya cuma dua: selalu panggil `self.r` (jangan lupa `self.`) dan gunakan pembagian float `4 / 3` (bukan `4 // 3`).",
        ],
        analogy: {
          title: "Analogi: Dua Kunci untuk Satu Brankas",
          text: "Menulis `k2 = k1` bukan berarti kamu membeli brankas kedua — kamu cuma menggandakan kunci untuk brankas yang sama. Kalau seseorang membuka brankas pakai kunci `k2` lalu menukar isinya jadi `20`, maka saat kamu buka pakai kunci `k1`, isinya tentu saja sudah `20`.",
        },
        code: `import math

# 1. Object Reference Aliasing (pola UAS)
class Kotak:
    def __init__(self, isi):
        self.isi = isi

k1 = Kotak(10)
k2 = k1               # Aliasing! k1 dan k2 menunjuk objek yang sama
k2.isi = 20
print("k1.isi:", k1.isi, "| k1 is k2:", k1 is k2)

# 2. Studi Kasus OOP + Modul math: class Ball
class Ball:
    def __init__(self, r):
        self.r = r

    def surface_area(self):
        return 4 * math.pi * (self.r ** 2)

    def volume(self):
        return (4 / 3) * math.pi * (self.r ** 3)

b = Ball(5)
print(f"Luas: {b.surface_area():.1f}, Volume: {b.volume():.1f}")`,
        codeCaption:
          "Efek aliasing pada objek `Kotak` serta implementasi `class Ball` yang menggabungkan atribut `self.r` dengan `math.pi`.",
        output: `k1.isi: 20 | k1 is k2: True
Luas: 314.2, Volume: 523.6`,
        traceTable: {
          headers: ["Baris Kode", "Referensi k1", "Referensi k2", "Isi Objek #1", "Nilai k1.isi"],
          rows: [
            ["k1 = Kotak(10)", "#Obj1", "(belum ada)", "isi = 10", "10"],
            ["k2 = k1", "#Obj1", "#Obj1 (sama!)", "isi = 10", "10"],
            ["k2.isi = 20", "#Obj1", "#Obj1 (sama!)", "isi = 20", "20 (ikut berubah!)"],
          ],
        },
        wrongVsRight: {
          wrong: `class Ball:
    def __init__(self, r):
        self.r = r
    def volume(self):
        return (4 // 3) * math.pi * (r ** 3)  # Bug: 4//3 = 1 & lupa self.r!`,
          right: `class Ball:
    def __init__(self, r):
        self.r = r
    def volume(self):
        return (4 / 3) * math.pi * (self.r ** 3)`,
          why: "Ada dua bug fatal di versi kiri: `r` tanpa `self.` memicu `NameError`, dan `4 // 3` adalah floor division yang bernilai `1` (bukan `1.333...`). Selalu pakai `self.r` dan `4 / 3`.",
        },
        trap: "Jangan sampai lupa `self.` saat mengakses atribut di dalam method lain (`self.r`, bukan `r`), dan jangan tertukar `4 / 3` dengan `4 // 3` saat menghitung volume bola!",
        quickCheck: {
          question:
            "Setelah menjalankan `k1 = Kotak(10)`, `k2 = k1`, lalu `k2 = Kotak(99)`, berapakah nilai `k1.isi` sekarang?",
          answer:
            "Tetap `10`! Karena baris `k2 = Kotak(99)` membuat objek baru dan memindahkan referensi `k2` ke objek baru tersebut — ia tidak mengubah atribut objek lama yang masih ditunjuk oleh `k1`.",
        },
      },
    ],
    cheatSheet: [
      {
        term: "Encapsulation",
        detail: "Membungkus atribut (data) dan method (perilaku) dalam satu unit class.",
      },
      {
        term: 'Car("Tesla")',
        detail: "Instansiasi objek di Python langsung panggil nama class, TANPA keyword `new`.",
      },
      {
        term: "__init__(self, ...)",
        detail: "Constructor (2 underscore kiri & kanan) yang otomatis jalan saat objek dibuat.",
      },
      {
        term: "self",
        detail: "Merujuk pada objek/instance yang sedang aktif; wajib jadi parameter pertama method.",
      },
      {
        term: "Class vs Instance Attr",
        detail: "Class attr dibagi bersama semua objek (`A.angka`); instance attr (`self.x`) unik per objek.",
      },
      {
        term: "Lookup order (s1.os)",
        detail: "Python cek atribut instance dulu baru class; `s1.os = ...` hanya menimpa di `s1`.",
      },
      {
        term: "Bound vs Unbound",
        detail: "`obj.tambah(5, 3)` dan `Hitung.tambah(obj, 5, 3)` valid; `Hitung.tambah(5, 3)` `TypeError`.",
      },
      {
        term: "Object Aliasing",
        detail: "`k2 = k1` merujuk objek yang sama — mengubah `k2.isi` ikut mengubah `k1.isi`.",
      },
    ],
  },
];
