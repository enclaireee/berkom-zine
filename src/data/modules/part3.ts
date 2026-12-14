import { LearningModule } from "@/types/quiz";

export const PART3_MODULES: LearningModule[] = [
  {
    id: "lists",
    issueNumber: "05",
    title: "Struktur Data: List & Slicing",
    subtitle: "Indexing negatif, slicing step mundur, memori aliasing vs shallow copy, iterasi, & sorting lambda",
    examWeight: "~10% UAS",
    accentTag: "DATA STRUCTURES",
    readingMinutes: 12,
    summary:
      "List adalah wadah serbaguna yang paling sering muncul di UAS Berkom. Kuncinya bukan sekadar hafal method, tapi paham bagaimana Python menyimpan referensi memori di balik layar — terutama saat slicing mundur, shallow copy, dan sorting.",
    introParagraphs: [
      "Sampai bab sebelumnya, satu variabel cuma bisa menampung satu nilai dalam satu waktu. Bayangkan kamu diminta menyimpan nilai kuis 120 mahasiswa Berkom — jelas mustahil bikin variabel nilai_1, nilai_2, sampai nilai_120 secara manual. Di sinilah List masuk sebagai penyelamat: satu wadah berurutan yang bisa menampung banyak data sekaligus, diakses lewat nomor urut (indeks), dan bisa diubah-ubah isinya kapan saja.",
      "Di soal UAS, materi List jarang menanyakan definisi teori. Dosen justru suka menguji ketelitianmu lewat tiga area maut: slicing dengan step negatif, efek perubahan memori pada aliasing vs shallow copy, dan sorting list berisi tuple pakai lambda. Di bab ini kita bedah semuanya pelan-pelan sampai mental model-nya benar-benar nempel di kepala.",
    ],
    sections: [
      {
        heading: "1. List sebagai Wadah Mutable, Indexing Positif vs Negatif, & Method Mutasi",
        paragraphs: [
          "Di Python, List ditulis menggunakan kurung siku `[...]` dengan elemen dipisahkan koma. Sifat terpenting dari List adalah **ordered** (urutannya dijaga persis seperti saat dimasukkan) dan **mutable** (isinya bisa diubah, ditambah, atau dihapus langsung di tempat tanpa harus membuat list baru). Satu list bahkan boleh berisi campuran tipe data — misalnya angka, string, boolean, sampai list lain di dalamnya.",
          "Setiap elemen di dalam list punya dua alamat sekaligus: **indeks positif** yang selalu dimulai dari `0` dari sisi kiri, dan **indeks negatif** yang dimulai dari `-1` untuk elemen paling kanan. Indeks negatif ini fitur khas Python yang super praktis — daripada repot menulis `nums[len(nums) - 1]` untuk mengambil elemen terakhir, kamu cukup tulis `nums[-1]`.",
          "Karena list bersifat mutable, Python menyediakan beberapa method untuk memodifikasi isinya secara langsung (in-place). Bedakan baik-baik antara `.append(x)` yang menaruh elemen di paling belakang, `.insert(i, x)` yang menyisipkan elemen di posisi tertentu lalu menggeser sisanya ke kanan, `.pop(i)` yang menghapus berdasarkan **indeks** sekaligus mengembalikan nilai yang terhapus, dan `.remove(x)` yang menghapus kemunculan pertama berdasarkan **nilainya**.",
        ],
        analogy: {
          title: "Analogi: Gerbong Kereta Bernomor",
          text: "Bayangkan List seperti rangkaian gerbong kereta api. Gerbong paling depan bernomor 0, berikutnya 1, 2, dan seterusnya. Kalau kondektur menghitung dari belakang, gerbong paling ujung disebut -1. Kamu bebas menyambung gerbong baru di belakang (.append), menyisipkan gerbong di tengah (.insert), atau melepas satu gerbong tertentu (.pop) — seluruh rangkaian tetap kereta yang sama.",
        },
        code: `nums = [10, 20, 30, 40]
print("Pertama:", nums[0], "| Terakhir:", nums[-1])

nums.append(50)           # Tambah di ujung belakang -> [10, 20, 30, 40, 50]
nums.insert(1, 15)        # Sisipkan 15 di indeks 1 -> [10, 15, 20, 30, 40, 50]
terhapus = nums.pop(0)    # Hapus indeks 0 (10) & simpan nilainya
nums.remove(30)           # Hapus nilai 30 (bukan indeks 30!)

print("Terhapus:", terhapus)
print("Isi akhir:", nums)`,
        codeCaption: "Demonstrasi indexing positif/negatif dan 4 method mutasi utama pada List.",
        output: `Pertama: 10 | Terakhir: 40
Terhapus: 10
Isi akhir: [15, 20, 40, 50]`,
        traceTable: {
          headers: ["Operasi", "Isi nums Setelah Operasi", "Nilai Kembali (Return)"],
          rows: [
            ["Awal", "[10, 20, 30, 40]", "-"],
            ["nums.append(50)", "[10, 20, 30, 40, 50]", "None"],
            ["nums.insert(1, 15)", "[10, 15, 20, 30, 40, 50]", "None"],
            ["nums.pop(0)", "[15, 20, 30, 40, 50]", "10 (disimpan di terhapus)"],
            ["nums.remove(30)", "[15, 20, 40, 50]", "None"],
          ],
        },
        wrongVsRight: {
          wrong: `nums = [10, 20, 30]
nums = nums.append(40)
print(nums)  # Hasilnya None!`,
          right: `nums = [10, 20, 30]
nums.append(40)
print(nums)  # [10, 20, 30, 40]`,
          why: "Method mutasi seperti `.append()`, `.insert()`, dan `.remove()` mengubah list secara in-place dan mengembalikan `None`. Kalau kamu menimpa `nums = nums.append(40)`, isi list-mu malah hilang jadi `None`!",
        },
        trap: "Jangan tertukar antara `.pop(2)` dan `.remove(2)`! `.pop(2)` menghapus elemen di **indeks ke-2**, sedangkan `.remove(2)` mencari dan menghapus **angka 2** yang pertama kali ketemu (dan melempar `ValueError` kalau angka 2 tidak ada).",
        quickCheck: {
          question: "Jika `buah = [\"apel\", \"jeruk\", \"mangga\"]`, apa hasil dari `buah.pop()` tanpa argumen, dan apa isi `buah` sekarang?",
          answer: "`.pop()` tanpa argumen otomatis menghapus dan mengembalikan elemen terakhir (`\"mangga\"`). Jadi return-nya `\"mangga\"`, dan `buah` menjadi `[\"apel\", \"jeruk\"]`.",
        },
      },
      {
        heading: "2. Masterclass List Slicing `list[start:stop:step]` (Termasuk Step Negatif)",
        paragraphs: [
          "Kalau indexing mengambil satu elemen saja, **slicing** mengambil potongan (sub-list) dari sebuah list dan selalu menghasilkan **list baru**. Format lengkapnya adalah `data[start:stop:step]`. Aturan emas yang tidak boleh pernah lupa: `start` bersifat **inklusif** (ikut diambil), sedangkan `stop` selalu **eksklusif** (berhenti tepat SEBELUM mencapai indeks `stop`).",
          "Saat `step` bernilai positif (default-nya `1`), Python berjalan dari kiri ke kanan: dimulai dari `start`, lalu melompat `+step` terus-menerus selama posisinya masih di sebelah kiri `stop`. Jadi `data[1:5:2]` mengambil indeks `1`, lalu `1 + 2 = 3`, lalu `3 + 2 = 5` (sudah menyentuh `stop = 5`, berhenti!).",
          "Nah, bagian yang paling sering bikin mahasiswa terjebak di UAS adalah **step negatif** (misalnya `-1` atau `-2`). Begitu `step` negatif, arah perjalanan Python berbalik menjadi dari **kanan ke kiri**! Artinya `start` harus berada di sebelah kanan `stop`. Kalau `start` malah di sebelah kiri `stop` saat step negatif, Python tidak error — melainkan diam-diam mengembalikan list kosong `[]`.",
          "Perhatikan juga perbedaan super halus antara `data[-2:0:-2]` dan `data[-2::-2]`. Pada `data[-2:0:-2]`, kamu secara eksplisit memasang pagar `stop = 0`. Karena `stop` eksklusif, elemen di indeks `0` **TIDAK** ikut terambil! Sebaliknya, jika `stop` dikosongkan (`data[-2::-2]`), artinya tidak ada pagar — Python jalan mundur terus sampai elemen paling awal (indeks `0`) ikut masuk.",
        ],
        analogy: {
          title: "Analogi: Lampu Merah di Jalan Satu Arah",
          text: "Anggap `stop` sebagai garis lampu merah: kamu berhenti TEPAT sebelum menginjak garis itu, jadi kotak di indeks `stop` tidak pernah kamu injak. Kalau `step` negatif, mobilmu jalan mundur dari kanan ke kiri — dan kalau `stop` dikosongkan, berarti tidak ada lampu merah sampai ujung jalan.",
        },
        code: `data = [10, 20, 30, 40, 50, 60]
# Indeks + :  0   1   2   3   4   5
# Indeks - : -6  -5  -4  -3  -2  -1

print("1.", data[1:5:2])    # Maju: indeks 1, 3
print("2.", data[4:1:-1])   # Mundur: indeks 4, 3, 2 (stop di 1)
print("3.", data[-2:0:-2])  # Mundur: indeks 4 (-2), 2 (stop di 0 -> 10 gak ikut!)
print("4.", data[-2::-2])   # Mundur tanpa stop: indeks 4, 2, 0
print("5.", data[::-1])     # Trik klasik membalik seluruh list`,
        codeCaption: "Membandingkan slicing maju, mundur dengan pagar `stop`, dan mundur tanpa pagar.",
        output: `1. [20, 40]
2. [50, 40, 30]
3. [50, 30]
4. [50, 30, 10]
5. [60, 50, 40, 30, 20, 10]`,
        traceTable: {
          headers: ["Ekspresi Slicing", "Posisi Start", "Pagar Stop (Eksklusif)", "Indeks yang Diambil", "Hasil Output"],
          rows: [
            ["data[1:5:2]", "indeks 1 (20)", "indeks 5 (60)", "1, 3", "[20, 40]"],
            ["data[4:1:-1]", "indeks 4 (50)", "indeks 1 (20)", "4, 3, 2", "[50, 40, 30]"],
            ["data[-2:0:-2]", "indeks 4 (50)", "indeks 0 (10)", "4, 2 (0 stop!)", "[50, 30]"],
            ["data[-2::-2]", "indeks 4 (50)", "tidak ada (bablas)", "4, 2, 0", "[50, 30, 10]"],
            ["data[1:4:-1]", "indeks 1 (20)", "indeks 4 (50)", "salah arah!", "[]"],
          ],
        },
        wrongVsRight: {
          wrong: `data = [10, 20, 30, 40, 50, 60]
# Mau ambil 50, 30, 10 tapi pasang stop = 0
print(data[-2:0:-2])  # [50, 30] -> 10 ketinggalan!`,
          right: `data = [10, 20, 30, 40, 50, 60]
# Kosongkan stop agar indeks 0 ikut terambil
print(data[-2::-2])   # [50, 30, 10]`,
          why: "Karena `stop` selalu eksklusif, menulis `0` sebagai `stop` membuat Python berhenti tepat sebelum indeks `0`. Untuk menyertakan indeks `0` saat berjalan mundur, biarkan posisi `stop` kosong.",
        },
        trap: "Soal UAS sangat suka membandingkan `data[-2:0:-2]` vs `data[-2::-2]` pada list yang sama! Selalu tulis baris indeks positif (`0..n-1`) dan negatif (`-n..-1`) di kertas coretan sebelum menentukan indeks mana saja yang terambil.",
        quickCheck: {
          question: "Jika `huruf = [\"A\", \"B\", \"C\", \"D\", \"E\"]`, apa output dari `huruf[3:0:-1]`?",
          answer: "Mulai dari indeks 3 (`\"D\"`), mundur satu langkah ke indeks 2 (`\"C\"`), indeks 1 (`\"B\"`), lalu berhenti sebelum indeks 0 (`\"A\"`). Hasilnya `[\"D\", \"C\", \"B\"]`.",
        },
      },
      {
        heading: "3. Memahami Memori Python: Aliasing vs Operator `+` vs Shallow Copy",
        paragraphs: [
          "Ini adalah konsep yang paling sering bikin mahasiswa merasa \"kok hasil print-nya gak masuk akal?\". Di Python, variabel bukanlah kotak yang menyimpan isi list secara fisik — variabel hanyalah **label nama (referensi)** yang menunjuk ke alamat objek list di memori komputer. Memahami satu kalimat ini saja akan membuatmu kebal terhadap semua jebakan memori di UAS.",
          "Pertama, **Aliasing (`b = a`)**: ketika kamu menulis `b = a`, Python TIDAK menyalin isi list `a`. Python hanya menempelkan stiker nama `b` ke objek list yang persis sama dengan `a`. Akibatnya, kalau kamu mengubah `b[0] = 99`, maka `a[0]` otomatis ikut berubah jadi `99` karena keduanya menunjuk rumah yang sama.",
          "Kedua, **Operator `+` (`gabung = l1 + l2`)**: operator penggabungan selalu menciptakan **objek list baru** di memori yang terpisah dari `l1` dan `l2`. Jadi setelah `gabung = l1 + l2` dibuat, melakukan `l1.pop(0)` atau `gabung[-1] = 100` sama sekali tidak saling memengaruhi untuk elemen primitif (angka/string).",
          "Ketiga, **Shallow Copy (`b = list(a)` atau `b = a[:]`)**: cara ini membuat wadah list luar yang baru, sehingga mengganti `b[0] = 100` aman dan tidak menyentuh `a[0]`. TETAPI, jika di dalam `a` ada **nested list** seperti `a = [1, [2, 3], 4]`, shallow copy hanya menyalin *alamat referensi* dari `[2, 3]`, bukan membuat salinan list dalamnya! Jadi `a[1]` dan `b[1]` tetap menunjuk ke nested list `[2, 3]` yang sama persis. Begitu kamu memodifikasi `b[1][0] = 99`, perubahan itu bocor langsung ke `a[1][0]`!",
        ],
        analogy: {
          title: "Analogi: Fotokopi Daftar Isi vs Fotokopi Isi Folder",
          text: "Aliasing (`b = a`) itu seperti dua orang memegang kunci ke kamar yang sama. Shallow copy (`b = list(a)`) itu seperti kamu membeli tas baru lalu menaruh salinan kertas catatan biasa di dalamnya, TAPI untuk kotak pensil di dalam tas (nested list), kamu dan temanmu masih patungan pakai satu kotak pensil yang sama lewat tali penghubung — kalau dia coret isi kotak pensil itu, punyamu ikut kecoret.",
        },
        code: `# Kasus 1: Operator + membuat list baru yang independen
l1 = [1, 2, 3]
l2 = [4, 5, 6]
gabung = l1 + l2
gabung[-1] = 100
l1.pop(0)
print("l1:", l1)
print("gabung:", gabung)

# Kasus 2: Shallow copy pada nested list (Jebakan klasik UAS!)
a = [1, [2, 3], 4]
b = list(a)      # Wadah luar baru, tapi b[1] masih nunjuk objek [2, 3] yang sama!
b[0] = 100       # Aman: cuma ubah slot 0 milik b
b[1][0] = 99     # BOCOR: memutasi objek [2, 3] yang dibagi bersama a!
print("a:", a)
print("b:", b)`,
        codeCaption: "Perbandingan efek mutasi pada operator `+` vs shallow copy `list(a)` pada nested list.",
        output: `l1: [2, 3]
gabung: [1, 2, 3, 4, 5, 100]
a: [1, [99, 3], 4]
b: [100, [99, 3], 4]`,
        traceTable: {
          headers: ["Baris Kode", "Isi a", "Isi b", "Kenapa Terjadi?"],
          rows: [
            ["a = [1, [2, 3], 4]", "[1, [2, 3], 4]", "-", "Objek list luar & list dalam [2, 3] dibuat"],
            ["b = list(a)", "[1, [2, 3], 4]", "[1, [2, 3], 4]", "Wadah b baru, tapi b[1] & a[1] berbagi referensi [2, 3]"],
            ["b[0] = 100", "[1, [2, 3], 4]", "[100, [2, 3], 4]", "Slot 0 di wadah b diganti; wadah a tidak tersentuh"],
            ["b[1][0] = 99", "[1, [99, 3], 4]", "[100, [99, 3], 4]", "Isi objek [2, 3] diubah in-place -> terlihat dari a dan b"],
          ],
        },
        wrongVsRight: {
          wrong: `a = [1, [2, 3], 4]
b = a[:]         # Shallow copy, nested list tetap nyambung!
b[1][0] = 99     # a ikut berubah jadi [1, [99, 3], 4]`,
          right: `import copy
a = [1, [2, 3], 4]
b = copy.deepcopy(a)  # Salin total sampai ke dalam-dalamnya
b[1][0] = 99          # a tetap aman: [1, [2, 3], 4]`,
          why: "`list(a)`, `a[:]`, dan `a.copy()` semuanya adalah **shallow copy**. Jika list berisi nested list dan kamu butuh salinan yang 100% terpisah, baru gunakan `copy.deepcopy(a)`.",
        },
        trap: "Hati-hati membedakan `b[1][0] = 99` (memutasi list dalam -> **bocor ke `a`**) dengan `b[1] = [99, 3]` (mengganti referensi slot `b[1]` ke list baru -> **`a` TIDAK berubah**)! Di UAS, detail kecil ini sering jadi pembeda jawaban benar dan salah.",
        quickCheck: {
          question: "Jika `x = [10, 20]`, lalu `y = x`, lalu `y.append(30)`, berapa nilai `len(x)`?",
          answer: "`3`! Karena `y = x` adalah aliasing, `x` dan `y` menunjuk ke objek list yang persis sama, sehingga `x` sekarang berisi `[10, 20, 30]`.",
        },
      },
      {
        heading: "4. Iterasi List & Pola Pengolahan Data (Filter & Akumulator)",
        paragraphs: [
          "Kekuatan utama List baru terasa ketika dipasangkan dengan perulangan. Ada dua gaya iterasi yang sering muncul di soal Berkom: iterasi langsung per elemen (`for angka in numbers:`) yang paling bersih dan Pythonic, serta iterasi berbasis indeks (`for i in range(len(numbers)):` atau `while i < len(numbers):`) yang berguna kalau kamu butuh tahu nomor indeksnya atau ingin memodifikasi elemen berdasarkan posisinya.",
          "Dalam pengolahan data, hampir semua soal pemrograman dasar berkutat pada dua pola inti: **pola akumulator** (menyiapkan variabel `total = 0` sebelum loop lalu menambahkan nilai di tiap iterasi) dan **pola filter** (mengecek kondisi `if`, misalnya `angka % 2 == 0` untuk menyaring bilangan genap, lalu mencetak atau memasukkannya ke list hasil).",
          "Saat tracing `while` loop pada list, pastikan kamu selalu mengecek dua hal: batas kondisinya harus `i < len(numbers)` (bukan `<=`, karena indeks terakhir adalah `len - 1`), dan posisi `i += 1` harus ditaruh di luar `if` agar `i` tetap naik meskipun elemen saat ini tidak lolos kondisi `if`.",
        ],
        analogy: {
          title: "Analogi: Ban Berjalan Pabrik Sortir Buah",
          text: "Iterasi list itu seperti buah yang lewat satu per satu di ban berjalan. Pola filter (`if`) adalah sensor yang memilih buah matang saja, sedangkan pola akumulator (`total += ...` atau `hasil.append(...)`) adalah keranjang penampung di ujung ban berjalan.",
        },
        code: `numbers = [5, 4, 3, 2, 1]
i = 0
total_genap = 0

while i < len(numbers):
    if numbers[i] % 2 == 0:
        print(numbers[i], end=" ")
        total_genap += numbers[i]
    i += 1

print("\\nTotal genap:", total_genap)`,
        codeCaption: "Menggabungkan iterasi `while`, filter bilangan genap, dan pola akumulator pada List.",
        output: `4 2 
Total genap: 6`,
        traceTable: {
          headers: ["Iterasi", "i", "numbers[i]", "numbers[i] % 2 == 0?", "Output Dicetak", "total_genap"],
          rows: [
            ["1", "0", "5", "False (5 % 2 = 1)", "-", "0"],
            ["2", "1", "4", "True", "4 ", "4"],
            ["3", "2", "3", "False (3 % 2 = 1)", "-", "4"],
            ["4", "3", "2", "True", "2 ", "6"],
            ["5", "4", "1", "False (1 % 2 = 1)", "-", "6"],
            ["Selesai", "5", "-", "5 < 5 False (berhenti)", "Total genap: 6", "6"],
          ],
        },
        wrongVsRight: {
          wrong: `i = 0
while i <= len(numbers):  # IndexError saat i == 5!
    if numbers[i] % 2 == 0:
        print(numbers[i])
        i += 1            # BUG: kalau ganjil, i gak naik -> infinite loop!`,
          right: `i = 0
while i < len(numbers):   # Berhenti di indeks len - 1
    if numbers[i] % 2 == 0:
        print(numbers[i])
    i += 1                # Sejajar dengan if, selalu naik tiap iterasi`,
          why: "Ada dua kesalahan fatal di versi kiri: pertama, `i <= len(numbers)` akan mengakses indeks di luar batas (`IndexError`); kedua, menaruh `i += 1` di dalam `if` menyebabkan infinite loop begitu bertemu bilangan ganjil.",
        },
        trap: "Kalau ada soal yang meminta mencetak elemen dengan `end=\" \"`, perhatikan bahwa semua angka yang lolos filter akan dicetak **dalam satu baris** dipisahkan spasi, bukan turun baris per angka.",
        quickCheck: {
          question: "Jika `nums = [2, 7, 4]` dan kita jalankan `total = 0` lalu `for n in nums: total += n`, apakah `nums` ikut berubah?",
          answer: "Tidak! Variabel `n` hanya membaca salinan nilai elemen satu per satu; isi list `nums` tetap `[2, 7, 4]`, dan `total` bernilai `13`.",
        },
      },
      {
        heading: "5. Sorting List & `data.sort(key=lambda x: x[1])` untuk List of Tuples",
        paragraphs: [
          "Python menyediakan dua cara utama untuk mengurutkan list: method `data.sort()` dan fungsi bawaan `sorted(data)`. Perbedaan keduanya sangat penting dan sering keluar di ujian: `data.sort()` mengurutkan list secara **in-place** (mengubah urutan list aslinya langsung) dan mengembalikan `None`, sedangkan `sorted(data)` membiarkan list aslinya utuh lalu mengembalikan **list baru** yang sudah terurut.",
          "Secara default, Python mengurutkan dari kecil ke besar (ascending). Jika list berisi tuple — misalnya `data = [(1, 3), (4, 1), (2, 2)]` — default sorting akan membandingkan elemen pertama (`x[0]`) terlebih dahulu. Lalu bagaimana kalau kita ingin mengurutkan berdasarkan elemen kedua (`x[1]`), misalnya mengurutkan daftar `(nama, nilai)` berdasarkan nilainya?",
          "Di sinilah parameter `key=` berperan! Kamu cukup memberikan fungsi kecil (biasanya `lambda`) yang memberi tahu Python: \"nilai apa dari tiap item yang harus dipakai sebagai patokan perbandingan?\". Saat kamu menulis `data.sort(key=lambda x: x[1])`, Python akan mengintip elemen indeks `1` dari setiap tuple (`3`, `1`, `2`), mengurutkan berdasarkan angka-angka tersebut menjadi `1, 2, 3`, lalu menyusun ulang tuple aslinya sesuai urutan itu. Tambahkan `reverse=True` jika ingin urutan menurun (descending).",
        ],
        analogy: {
          title: "Analogi: Mengurutkan Kartu Mahasiswa Berdasarkan IPK",
          text: "Setiap tuple `(nama, ipk)` adalah satu kartu mahasiswa. Parameter `key=lambda x: x[1]` adalah instruksi kepada petugas: 'Jangan urutkan berdasarkan nama di sisi kiri; lihat saja angka IPK di sisi kanan (`x[1]`), lalu susun seluruh kartunya mengikuti urutan IPK itu.'",
        },
        code: `data = [(1, 3), (4, 1), (2, 2)]

# Urutkan ascending berdasarkan elemen kedua (indeks 1):
data.sort(key=lambda x: x[1])
print("Ascending by x[1]:", data)

# Jika ingin descending tanpa mengubah list asli, pakai sorted():
turun = sorted(data, key=lambda x: x[1], reverse=True)
print("Descending (baru):", turun)
print("List asli tetap  :", data)`,
        codeCaption: "Mengurutkan list of tuples berdasarkan elemen kedua menggunakan `key=lambda x: x[1]`.",
        output: `Ascending by x[1]: [(4, 1), (2, 2), (1, 3)]
Descending (baru): [(1, 3), (2, 2), (4, 1)]
List asli tetap  : [(4, 1), (2, 2), (1, 3)]`,
        traceTable: {
          headers: ["Elemen x", "Nilai Kunci (x[1])", "Peringkat Ascending", "Posisi Akhir di data"],
          rows: [
            ["(1, 3)", "3", "ke-3 (terbesar)", "indeks 2"],
            ["(4, 1)", "1", "ke-1 (terkecil)", "indeks 0"],
            ["(2, 2)", "2", "ke-2 (tengah)", "indeks 1"],
          ],
        },
        wrongVsRight: {
          wrong: `data = [(1, 3), (4, 1), (2, 2)]
hasil = data.sort(key=lambda x: x[1])
print(hasil)  # Output: None!`,
          right: `data = [(1, 3), (4, 1), (2, 2)]
data.sort(key=lambda x: x[1])
print(data)   # [(4, 1), (2, 2), (1, 3)]`,
          why: "`.sort()` tidak mengembalikan list yang terurut — ia mengembalikan `None` karena pengurutan dilakukan langsung di dalam `data`. Kalau kamu ingin menyimpan hasil sort ke variabel baru, gunakan `sorted(data, key=...)`.",
        },
        trap: "Jangan pernah menulis `data = data.sort(...)` di kode maupun mengira `print(data.sort())` akan mencetak list terurut! `print(data.sort())` selalu mencetak `None`.",
        quickCheck: {
          question: "Jika `skor = [(\"Ani\", 85), (\"Budi\", 95), (\"Cici\", 70)]`, apa elemen pertama (`skor[0]`) setelah menjalankan `skor.sort(key=lambda x: x[1], reverse=True)`?",
          answer: "`(\"Budi\", 95)`! Karena `key=lambda x: x[1]` mengambil nilainya (`85, 95, 70`) dan `reverse=True` mengurutkan dari terbesar ke terkecil.",
        },
      },
    ],
    cheatSheet: [
      { term: "data[0] & data[-1]", detail: "Indeks positif mulai dari 0 (kiri); indeks negatif mulai dari -1 (kanan)." },
      { term: ".pop(i) vs .remove(x)", detail: "`.pop(i)` hapus berdasar indeks & return nilainya; `.remove(x)` hapus berdasar nilai pertama & return `None`." },
      { term: "a[start:stop:step]", detail: "`start` inklusif, `stop` selalu eksklusif. Step negatif berjalan dari kanan ke kiri." },
      { term: "a[-2:0:-2] vs a[-2::-2]", detail: "Ada `0` di `stop` berarti indeks 0 TIDAK ikut; kosongkan `stop` agar bablas sampai indeks 0." },
      { term: "b = a (Aliasing)", detail: "`a` dan `b` menunjuk objek list yang sama persis — ubah satu, keduanya berubah." },
      { term: "c = a + b", detail: "Selalu membuat objek list baru yang independen dari `a` dan `b`." },
      { term: "list(a) / a[:] (Shallow Copy)", detail: "Wadah luar baru, tapi nested list di dalamnya masih berbagi referensi memori!" },
      { term: "a.sort(key=lambda x: x[1])", detail: "Urutkan in-place berdasarkan elemen ke-2 tiap item; return value-nya adalah `None`." },
    ],
  },
  {
    id: "tuples-dicts",
    issueNumber: "06",
    title: "Tuple & Dictionary",
    subtitle: "Immutability tuple, list di dalam tuple, nested dictionary, .items()/.values(), & .update()",
    examWeight: "~12% UAS",
    accentTag: "COLLECTIONS",
    readingMinutes: 11,
    summary:
      "Tuple adalah saudara kembar List yang bersifat immutable (pakai `()`), sedangkan Dictionary adalah kamus pasangan `key: value` (pakai `{}`). Kuasai dua jebakan legendaris bab ini: list di dalam tuple tetap bisa di-append, dan iterasi default dictionary cuma mengambil keys.",
    introParagraphs: [
      "Setelah kenal List, kamu mungkin bertanya: kalau List sudah sebegitu fleksibel, buat apa Python repot-repot punya Tuple dan Dictionary? Jawabannya ada pada dua kebutuhan nyata saat ngoding: pertama, kadang kamu ingin data yang **terkunci aman** agar tidak sengaja diubah di tengah jalan (seperti koordinat GPS atau tanggal lahir) — itulah tugas **Tuple**. Kedua, kadang kamu tidak mau mencari data pakai nomor indeks `0, 1, 2`, melainkan langsung pakai **nama label** seperti `mahasiswa[\"ipk\"]` — itulah kekuatan **Dictionary**.",
      "Di UAS Berkom, bab Tuple & Dictionary menyumbang sekitar 12% soal dan hampir semuanya menguji detail perilaku Python yang sering bikin kaget pemula. Mulai dari kenapa `tup[2].append(5)` tidak error padahal tuple itu immutable, sampai jebakan `L = [D[2]]` yang diam-diam membentuk nested tuple. Yuk kita bongkar satu per satu!",
    ],
    sections: [
      {
        heading: "1. Mengenal Tuple: Sintaks `()`, Immutability, & Iterasi yang Valid vs Salah",
        paragraphs: [
          "Tuple dibuat dengan tanda kurung biasa `(...)` dan koma pemisah, misalnya `numbers = (10, 11, 12)`. Sebenarnya, penentu utama sebuah tuple di Python adalah **tanda komanya**, bukan kurungnya! Itu sebabnya kalau kamu ingin membuat tuple berisi satu elemen saja, kamu wajib menaruh koma di belakangnya: `satu = (10,)`. Tanpa koma, `(10)` hanya dianggap integer biasa di dalam kurung matematika.",
          "Sama seperti List, Tuple bersifat **ordered** (mendukung indexing `t[0]`, indeks negatif `t[-1]`, slicing `t[1:]`, dan fungsi `len(t)`). Bedanya satu hal besar: Tuple bersifat **immutable** — setelah dibuat, kamu tidak bisa mengganti elemennya (`t[0] = 99` akan langsung melempar `TypeError`), tidak punya `.append()`, dan tidak punya `.pop()`. Sifat terkunci ini membuat Tuple lebih hemat memori, lebih aman untuk data read-only, dan bahkan bisa dipakai sebagai key di Dictionary.",
          "Untuk menelusuri isi Tuple, kamu bisa memakai `for` loop biasa seperti pada List: `for number in numbers:`, `for i in numbers:`, atau bahkan `for i in list(numbers):` — semuanya 100% valid karena nama variabel loop bebas kamu pilih. Yang sering jadi soal jebakan pilihan ganda di UAS adalah penulisan seperti `for numbers in tuple:` — ini SALAH fatal karena `tuple` adalah nama tipe data built-in Python (bukan variabel tuple milikmu), sehingga Python akan melempar `TypeError: 'type' object is not iterable`!",
        ],
        analogy: {
          title: "Analogi: Dokumen yang Sudah Dilaminating",
          text: "Kalau List itu papan tulis yang bebas dihapus dan ditulis ulang, Tuple adalah dokumen yang sudah dilaminating. Kamu tetap bisa membaca halaman mana saja (`t[1]`) atau memfotokopi sebagian halamannya (slicing), tapi kamu tidak bisa menghapus tulisan di dalamnya pakai penghapus.",
        },
        code: `numbers = (10, 11, 12)
tunggal = (42,)            # Tuple 1 elemen wajib pakai koma!
bukan_tuple = (42)         # Ini cuma int biasa

print("Indeks 1:", numbers[1])
print("Tipe tunggal:", type(tunggal), "| bukan_tuple:", type(bukan_tuple))

# Variasi iterasi tuple yang VALID:
for n in numbers:
    print(n, end=" ")`,
        codeCaption: "Sintaks dasar tuple, aturan koma untuk 1 elemen, indexing, dan iterasi valid.",
        output: `Indeks 1: 11
Tipe tunggal: <class 'tuple'> | bukan_tuple: <class 'int'>
10 11 12 `,
        wrongVsRight: {
          wrong: `numbers = (10, 11, 12)
for numbers in tuple:   # SALAH! 'tuple' adalah nama class built-in
    print(numbers)`,
          right: `numbers = (10, 11, 12)
for number in numbers:  # BENAR! Iterasi terhadap variabel 'numbers'
    print(number)`,
          why: "Di Python, yang ditaruh setelah kata `in` haruslah **nama variabel objek iterable** (seperti `numbers`), bukan nama tipe datanya (`tuple`). Selain itu, memakai nama variabel loop yang sama dengan nama koleksi aslinya juga menimpa variabel tersebut.",
        },
        trap: "Soal pilihan ganda UAS sering menanyakan 'Manakah cara iterasi tuple yang TIDAK valid?'. Cek baik-baik kata setelah `in` — kalau tertulis `in tuple:` (bukan nama variabelmu), itu pasti biang keroknya!",
        quickCheck: {
          question: "Apa yang terjadi jika kita menjalankan `t = (1, 2, 3)` lalu `t[0] = 99`?",
          answer: "Program berhenti dengan `TypeError: 'tuple' object does not support item assignment` karena tuple bersifat immutable.",
        },
      },
      {
        heading: "2. Operator `+` & `*` pada Tuple + Rahasia Kenapa `tup[2].append(5)` TIDAK Error",
        paragraphs: [
          "Meskipun Tuple tidak bisa diubah isinya, kamu tetap bisa membuat tuple baru menggunakan operator penggabungan (`+`) dan pengulangan (`*`). Ingat aturan prioritas operator (persis seperti matematika): **operator `*` selalu dieksekusi lebih dulu daripada `+`**! Jadi pada `t1 + t2 * 2`, Python menggandakan `t2` dulu menjadi `(3, 2, 1, 3, 2, 1)`, baru kemudian menyambungnya di belakang `t1`.",
          "Sekarang masuk ke salah satu soal paling legendaris di UAS Berkom: perhatikan kode `tup = (1, 2, [3, 4])` lalu `tup[2].append(5)`. Banyak mahasiswa langsung menjawab \"Error! Kan tuple immutable!\". Padahal kalau dijalankan di Python, kode ini **100% BERHASIL** dan menghasilkan `(1, 2, [3, 4, 5])`!",
          "Kenapa bisa begitu? Kembali ke mental model memori Python: sebuah tuple hanya menyimpan **daftar alamat referensi** ke setiap elemennya, dan immutability tuple berarti **daftar alamat tersebut tidak boleh diganti menunjuk ke objek lain**. Slot indeks `2` pada `tup` menunjuk ke sebuah objek `list` di memori. Saat kamu memanggil `tup[2].append(5)`, kamu sama sekali tidak mengganti alamat yang disimpan di slot `2` — kamu hanya masuk ke dalam objek list tersebut lalu menambah isinya. Karena list itu sendiri mutable, Python membolehkannya!",
        ],
        analogy: {
          title: "Analogi: Daftar Alamat Rumah yang Dilaminating",
          text: "Tuple itu seperti selembar kertas alamat yang sudah dilaminating: tertulis 'Slot 2 = Rumah Jl. Melati No. 3'. Kamu memang dilarang mencoret kertas itu untuk mengganti alamatnya ke Jl. Mawar (`tup[2] = [...]` -> Error). Tapi kamu tetap bebas datang ke rumah di Jl. Melati No. 3 lalu menaruh kursi baru di ruang tamunya (`tup[2].append(5)` -> Boleh!).",
        },
        code: `# 1. Prioritas * lebih tinggi daripada +
t1 = (1, 2, 3)
t2 = (3, 2, 1)
print("Hasil + dan *:", t1 + t2 * 2)

# 2. List mutable di dalam tuple immutable!
tup = (1, 2, [3, 4])
tup[2].append(5)     # VALID! Alamat slot 2 tetap sama, hanya isi list-nya yang berubah
print("Hasil mutasi :", tup)`,
        codeCaption: "Urutan evaluasi `t1 + t2 * 2` dan pembuktian bahwa `tup[2].append(5)` tidak error.",
        output: `Hasil + dan *: (1, 2, 3, 3, 2, 1, 3, 2, 1)
Hasil mutasi : (1, 2, [3, 4, 5])`,
        traceTable: {
          headers: ["Langkah", "Ekspresi / Aksi", "Hasil / Status", "Penjelasan"],
          rows: [
            ["1", "t2 * 2", "(3, 2, 1, 3, 2, 1)", "Operator * dievaluasi lebih dulu dari +"],
            ["2", "t1 + (3, 2, 1, 3, 2, 1)", "(1, 2, 3, 3, 2, 1, 3, 2, 1)", "Baru digabungkan di belakang t1"],
            ["3", "tup = (1, 2, [3, 4])", "Slot 2 -> objek list [3, 4]", "Tuple menyimpan referensi ke objek list"],
            ["4", "tup[2].append(5)", "(1, 2, [3, 4, 5])", "Objek list dimutasi in-place; referensi slot 2 tetap"],
          ],
        },
        wrongVsRight: {
          wrong: `tup = (1, 2, [3, 4])
tup[2] = [3, 4, 5]   # TypeError! Mengganti referensi slot tuple`,
          right: `tup = (1, 2, [3, 4])
tup[2].append(5)     # VALID! Mengubah isi list di dalam slot`,
          why: "Menulis `tup[2] = ...` mencoba mengganti pointer/referensi milik tuple (dilarang), sedangkan `tup[2].append(5)` memanggil method milik list yang ditunjuk slot `2` (diperbolehkan).",
        },
        trap: "Jangan sampai tertipu dua kali! Pada `t1 + t2 * 2`, hasilnya BUKAN `(t1 + t2) * 2`. Hitung `t2 * 2` dulu! Dan pada `tup = (1, 2, [3, 4])`, ingat: `tup[2].append(5)` itu VALID, bukan `TypeError`.",
        quickCheck: {
          question: "Jika `a = (1, 2)` dan `b = (3,)`, apa hasil dari `a + b * 3`?",
          answer: "`b * 3` dievaluasi dulu menjadi `(3, 3, 3)`, lalu digabung dengan `a`, menghasilkan `(1, 2, 3, 3, 3)`.",
        },
      },
      {
        heading: "3. Mengenal Dictionary (`key: value`) & Nested Dictionary Access",
        paragraphs: [
          "Kalau List dan Tuple mengakses data lewat nomor urut (`0, 1, 2`), **Dictionary** (`dict`) menyimpan data dalam bentuk pasangan **`key: value`** di dalam kurung kurawal `{...}`. Setiap `key` bertindak seperti kata di dalam kamus: harus **unik** (tidak boleh duplikat — kalau kamu menulis key yang sama dua kali, nilai yang paling akhir akan menimpa nilai sebelumnya) dan harus bertipe **immutable** (seperti `str`, `int`, atau `tuple`, tidak boleh `list`).",
          "Sementara itu, `value` di dalam dictionary bebas bertipe apa saja: bisa angka, string, list, tuple, bahkan **dictionary lain lagi**! Struktur dictionary di dalam dictionary inilah yang disebut **nested dictionary**, dan ini sangat sering dipakai untuk merepresentasikan data terstruktur seperti JSON atau profil mahasiswa.",
          "Cara mengakses nested dictionary sebenarnya super intuitif: kamu cukup membuka pintu satu per satu dari luar ke dalam dengan merangkai kurung siku, misalnya `data[\"b\"][\"y\"]`. Artinya: \"masuk dulu ke key `\"b\"` pada `data` (yang menghasilkan dictionary dalam `{\"x\": 10, \"y\": 20}`), lalu dari situ ambil key `\"y\"` (menghasilkan `20`).\" Jika key yang kamu cari tidak ada, kurung siku `data[\"z\"]` akan melempar `KeyError`, sedangkan `data.get(\"z\", 0)` mengembalikan nilai default `0` dengan aman.",
        ],
        analogy: {
          title: "Analogi: Loker Berlabel Nama & Loker di Dalam Loker",
          text: "Dictionary itu seperti deretan loker yang masing-masing ditempeli label nama (key), bukan cuma nomor urut. Nested dictionary `data[\"b\"][\"y\"]` ibarat kamu membuka loker berlabel 'b', lalu di dalamnya ada kotak kecil berlabel 'y' — kamu buka satu per satu dari luar ke dalam.",
        },
        code: `data = {
    "a": 1,
    "b": {"x": 10, "y": 20}
}

print("Nilai a      :", data["a"])
print("Nilai b -> y :", data["b"]["y"])

# Menambah key baru & mengubah value lama:
data["c"] = 30
data["b"]["x"] = 99
print("Setelah ubah :", data)
print("Akses aman   :", data.get("z", "Tidak ada"))`,
        codeCaption: "Akses dasar dictionary, nested dictionary `data[\"b\"][\"y\"]`, mutasi, dan `.get()`.",
        output: `Nilai a      : 1
Nilai b -> y : 20
Setelah ubah : {'a': 1, 'b': {'x': 99, 'y': 20}, 'c': 30}
Akses aman   : Tidak ada`,
        wrongVsRight: {
          wrong: `data = {"a": 1, "b": {"x": 10, "y": 20}}
print(data["y"])      # KeyError! "y" ada di dalam "b", bukan di luar`,
          right: `data = {"a": 1, "b": {"x": 10, "y": 20}}
print(data["b"]["y"]) # 20 -> buka key luar dulu, lalu key dalam`,
          why: "Python hanya mencari key di level terluar dictionary saat kamu menulis `data[\"y\"]`. Untuk mengambil key yang bersarang, kamu wajib melewati jalur key pembungkusnya secara berurutan.",
        },
        trap: "Perhatikan tipe data key! Key `\"1\"` (string) dan key `1` (integer) adalah **dua key yang berbeda** di Python. Selain itu, key di dictionary bersifat case-sensitive: `\"Nama\"` berbeda dengan `\"nama\"`.",
        quickCheck: {
          question: "Jika `nilai = {\"andi\": 80, \"andi\": 95}`, berapa isi `nilai[\"andi\"]` dan berapa `len(nilai)`?",
          answer: "`nilai[\"andi\"]` bernilai `95` dan `len(nilai)` adalah `1`, karena key duplikat akan ditimpa oleh nilai yang ditulis paling akhir.",
        },
      },
      {
        heading: "4. Iterasi Dictionary: Keys vs `.values()` vs `.items()`",
        paragraphs: [
          "Ini adalah salah satu sumber kehilangan poin paling klasik di soal coding maupun predict-output UAS. Ketika kamu melakukan perulangan langsung pada sebuah dictionary — `for x in numb_dict:` — banyak mahasiswa mengira `x` akan berisi pasangan `(key, value)` atau langsung berisi `value`-nya. Salah! Secara default, iterasi langsung pada dictionary **HANYA menghasilkan KEYS-nya saja**.",
          "Untungnya, Python menyediakan tiga \"kacamata\" (view method) yang super jelas untuk menelusuri dictionary sesuai kebutuhanmu: `d.keys()` (sama dengan iterasi default, mengambil semua key), `d.values()` (hanya mengambil semua value — cocok sekali untuk menjumlahkan total nilai!), dan `d.items()` (mengambil pasangan tuple `(key, value)` sekaligus).",
          "Dengan `d.items()`, kamu bisa langsung melakukan **tuple unpacking** di baris `for`: `for k, v in d.items():`. Variabel `k` otomatis menerima key dan `v` otomatis menerima value di setiap iterasi, sehingga kodenya jadi rapi dan mudah dibaca.",
        ],
        analogy: {
          title: "Analogi: Membaca Buku Daftar Harga",
          text: "`for k in menu:` cuma membacakan nama makanannya saja. `for v in menu.values():` cuma membacakan harganya saja (pas buat menghitung total belanja). `for k, v in menu.items():` membacakan nama makanan sekaligus harganya berpasangan.",
        },
        code: `numb_dict = {"satu": 2, "dua": 3, "tiga": 4}

# 1. Default loop -> hanya KEYS
print("Keys:", end=" ")
for k in numb_dict:
    print(k, end=" ")
print()

# 2. Pakai .values() -> menjumlahkan semua VALUES
total = 0
for v in numb_dict.values():
    total += v
print("Total values:", total)

# 3. Pakai .items() -> unpacking (key, value) sekaligus
for k, v in numb_dict.items():
    print(f"{k}={v}", end=" ")`,
        codeCaption: "Membandingkan tiga cara iterasi dictionary: default (keys), `.values()`, dan `.items()`.",
        output: `Keys: satu dua tiga 
Total values: 9
satu=2 dua=3 tiga=4 `,
        traceTable: {
          headers: ["Cara Iterasi", "Tipe Nilai yang Diambil", "Contoh di Iterasi ke-1", "Kegunaan Utama"],
          rows: [
            ["for k in d:", "Key saja (str/int/dll)", "\"satu\"", "Cek daftar key / akses d[k]"],
            ["for v in d.values():", "Value saja", "2", "Akumulasi total, cari max/min value"],
            ["for k, v in d.items():", "Pasangan (key, value)", "k = \"satu\", v = 2", "Cetak/olah label beserta nilainya"],
          ],
        },
        wrongVsRight: {
          wrong: `numb_dict = {"satu": 2, "dua": 3}
for k, v in numb_dict:  # ValueError! Default cuma kasih key string "satu"
    print(k, v)`,
          right: `numb_dict = {"satu": 2, "dua": 3}
for k, v in numb_dict.items():  # Wajib pakai .items() untuk unpacking
    print(k, v)`,
          why: "Tanpa `.items()`, Python hanya mengeluarkan satu key per iterasi (misalnya `\"satu\"` yang panjangnya 4 huruf). Mencoba membongkar 4 huruf ke 2 variabel `k, v` langsung melempar `ValueError: too many values to unpack`!",
        },
        trap: "Kalau ada soal menyuruh menjumlahkan semua angka di `d = {\"a\": 10, \"b\": 20}` lalu kamu menulis `for x in d: total += x`, program akan crash `TypeError` karena kamu mencoba menjumlahkan angka `0` dengan string `\"a\"`! Pakai `d.values()` atau `d[x]`.",
        quickCheck: {
          question: "Jika `harga = {\"kopi\": 15, \"teh\": 10}`, apa output dari `for x in harga: print(x)`?",
          answer: "Akan mencetak `kopi` di baris pertama dan `teh` di baris kedua (hanya key-nya, bukan angka 15 dan 10).",
        },
      },
      {
        heading: "5. Method `.update()` & Struktur Bersarang Dict Berisi List + Tuple",
        paragraphs: [
          "Ketika kamu perlu menggabungkan dua dictionary, Python punya method `d1.update(d2)` yang bekerja secara **in-place** (mengubah `d1` langsung dan mengembalikan `None`). Aturan mainnya ada dua: jika sebuah key dari `d2` **sudah ada** di `d1`, nilainya di `d1` akan **ditimpa** oleh nilai baru dari `d2`; sedangkan jika key tersebut **belum ada**, pasangan `key: value` itu akan langsung **ditambahkan** ke `d1`.",
          "Nah, untuk penutup bab ini, mari kita bedah tuntas salah satu soal struktur data bersarang paling tricky yang benar-benar muncul di UAS Berkom: sebuah dictionary `D = {1: [1, 2, 3], 2: (4, 6, 8)}` yang menyimpan list di key `1` dan tuple di key `2`. Untuk menambah angka `4` ke `D[1]`, tinggal panggil `D[1].append(4)` karena value-nya list.",
          "Masalah muncul saat kita ingin \"menambah\" angka `10` ke `D[2]` yang berupa tuple. Perhatikan baik-baik baris ini: `L = [D[2]]`. Banyak mahasiswa mengira `[D[2]]` mengubah tuple `(4, 6, 8)` menjadi list `[4, 6, 8]`. **SALAH BESAR!** Menulis `[D[2]]` justru membungkus seluruh tuple `(4, 6, 8)` sebagai **satu elemen tunggal** di dalam list baru: `[(4, 6, 8)]`! Sehingga saat `L.append(10)` dijalankan lalu dikonversi balik dengan `D[2] = tuple(L)`, hasilnya bukan `(4, 6, 8, 10)`, melainkan **nested tuple** `((4, 6, 8), 10)`!",
        ],
        analogy: {
          title: "Analogi: Memasukkan Kotak Tertutup ke Dalam Kardus",
          text: "`list(D[2])` itu seperti membuka kotak `(4, 6, 8)` lalu menuangkan isinya ke kardus baru -> `[4, 6, 8]`. Sebaliknya, `[D[2]]` itu seperti memasukkan seluruh kotak `(4, 6, 8)` bulat-bulat tanpa dibuka ke dalam kardus baru -> `[(4, 6, 8)]`. Saat ditambah angka `10`, isinya jadi satu kotak + satu angka `10`!",
        },
        code: `# 1. Menggabungkan dictionary dengan .update()
d1 = {"a": 1, "b": 2}
d2 = {"b": 3, "c": 4}
d1.update(d2)
print("Hasil update:", d1)

# 2. Bedah tuntas pola UAS: Dict berisi List & Tuple!
D = {1: [1, 2, 3], 2: (4, 6, 8)}
D[1].append(4)          # List boleh langsung append -> [1, 2, 3, 4]
L = [D[2]]              # HATI-HATI! Membungkus tuple jadi 1 elemen: [(4, 6, 8)]
L.append(10)            # Menjadi [(4, 6, 8), 10]
D[2] = tuple(L)         # Konversi ke tuple -> ((4, 6, 8), 10)

print("D[1]:", D[1])
print("D[2]:", D[2])`,
        codeCaption: "Cara kerja `.update()` dan perbedaan krusial membungkus tuple dengan `[D[2]]`.",
        output: `Hasil update: {'a': 1, 'b': 3, 'c': 4}
D[1]: [1, 2, 3, 4]
D[2]: ((4, 6, 8), 10)`,
        traceTable: {
          headers: ["Baris Kode", "Nilai L", "Nilai D[1]", "Nilai D[2]"],
          rows: [
            ["D = {1: [1, 2, 3], 2: (4, 6, 8)}", "-", "[1, 2, 3]", "(4, 6, 8)"],
            ["D[1].append(4)", "-", "[1, 2, 3, 4]", "(4, 6, 8)"],
            ["L = [D[2]]", "[(4, 6, 8)]", "[1, 2, 3, 4]", "(4, 6, 8)"],
            ["L.append(10)", "[(4, 6, 8), 10]", "[1, 2, 3, 4]", "(4, 6, 8)"],
            ["D[2] = tuple(L)", "[(4, 6, 8), 10]", "[1, 2, 3, 4]", "((4, 6, 8), 10)"],
          ],
        },
        wrongVsRight: {
          wrong: `# Jika tujuanmu mau menghasilkan (4, 6, 8, 10) yang flat:
L = [D[2]]       # Hasil: [(4, 6, 8)] -> malah bersarang!
L.append(10)
D[2] = tuple(L)  # ((4, 6, 8), 10)`,
          right: `# Gunakan list() untuk memecah isi tuple, atau operator +:
L = list(D[2])   # Hasil: [4, 6, 8] -> elemen dipecah rata
L.append(10)
D[2] = tuple(L)  # (4, 6, 8, 10)`,
          why: "Kurung siku `[x]` selalu membuat list baru dengan `x` sebagai **satu elemen utuh**, sedangkan fungsi `list(x)` mengiterasi `x` dan memindahkan setiap elemennya satu per satu ke dalam list baru.",
        },
        trap: "Di soal predict-output UAS, kalau kodenya memang menulis `L = [D[2]]`, JANGAN terkecoh memilih `(4, 6, 8, 10)`! Perhatikan tanda kurung ganda pada `((4, 6, 8), 10)` — itu jawaban yang benar untuk `L = [D[2]]`.",
        quickCheck: {
          question: "Jika `a = {\"x\": 1, \"y\": 2}` dan `b = {\"y\": 9, \"z\": 3}`, apa isi `a` setelah `a.update(b)`? Dan apakah `b` ikut berubah?",
          answer: "`a` menjadi `{'x': 1, 'y': 9, 'z': 3}` (key `\"y\"` ditimpa jadi `9`, key `\"z\"` ditambahkan). Sedangkan `b` tidak berubah sama sekali.",
        },
      },
    ],
    cheatSheet: [
      { term: "t = (10,) vs (10)", detail: "Tuple 1 elemen wajib pakai koma di belakang; tanpa koma hanya dianggap integer biasa." },
      { term: "for x in my_tuple:", detail: "Iterasi pakai nama variabel tuple-nya, BUKAN `for x in tuple:` (error!)." },
      { term: "t1 + t2 * 2", detail: "Prioritas `*` lebih tinggi daripada `+`; hitung pengulangan dulu baru digabung." },
      { term: "tup[2].append(5)", detail: "100% VALID jika `tup[2]` adalah `list`, karena isi list tetap mutable walau di dalam tuple." },
      { term: "data[\"b\"][\"y\"]", detail: "Akses nested dictionary dari key terluar ke key paling dalam secara berurutan." },
      { term: "for k in d:", detail: "Iterasi default dictionary hanya mengambil KEYS; pakai `.values()` untuk nilai dan `.items()` untuk `(k, v)`." },
      { term: "d1.update(d2)", detail: "Mengubah `d1` in-place: key yang sama ditimpa nilai `d2`, key baru ditambahkan." },
      { term: "[D[2]] vs list(D[2])", detail: "`[D[2]]` membungkus tuple sebagai 1 elemen (bikin nested tuple), sedangkan `list(D[2])` memecah isinya." },
    ],
  },
];
