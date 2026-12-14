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
    subtitle: "Membaca alur logika, simbol standar, & tracing Bubble Sort",
    examWeight: "~10% UAS",
    accentTag: "ALGORITHMS",
    summary:
      "Di UAS Berkom, soal flowchart & pseudocode sering menguji ketelitianmu membaca arah panah, kondisi berhenti loop, serta mencari bug seperti lupa menaikkan counter.",
    sections: [
      {
        heading: "Simbol Wajib Flowchart & Jumlah Garis Alir",
        body: "Setiap simbol flowchart punya peran dan jumlah panah masuk/keluar yang spesifik. Misalnya, inisialisasi variabel seperti Total = 0 memakai simbol Process (persegi panjang) dengan 1 panah masuk dan 1 panah keluar.",
        code: `# Ringkasan Simbol Flowchart:
[ Oval / Terminator ]  -> START / END (1 keluar atau 1 masuk)
[ Persegi Panjang ]    -> Process / Inisialisasi / Hitung (1 masuk, 1 keluar)
[ Jajar Genjang ]      -> Input / Output (INPUT N, PRINT X)
[ Belah Ketupat ]      -> Decision / Kondisi (1 masuk, 2 keluar: Yes & No)`,
        trap: "Jangan tertukar antara Process (persegi panjang, dipakai untuk Total = 0) dan Input/Output (jajar genjang, khusus baca/cetak data).",
      },
      {
        heading: "Tracing Pseudocode: Bubble Sort & Rekursi",
        body: "Soal pseudocode UAS sering meminta kondisi array tepat setelah iterasi outer-loop pertama (i = 0) pada Bubble Sort. Ingat: dalam 1 pass pertama, elemen terbesar selalu 'mengapung' ke paling kanan!",
        code: `A = [64, 34, 25, 12, 22]
# Pass i = 0 (bandingkan pasangan bersebelahan):
# (64, 34) -> swap -> [34, 64, 25, 12, 22]
# (64, 25) -> swap -> [34, 25, 64, 12, 22]
# (64, 12) -> swap -> [34, 25, 12, 64, 22]
# (64, 22) -> swap -> [34, 25, 12, 22, 64]`,
        output: "[34, 25, 12, 22, 64]",
        trap: "Hati-hati! Soal menanyakan hasil setelah iterasi PERTAMA, bukan array yang sudah terurut sempurna.",
      },
    ],
    cheatSheet: [
      { term: "Process (Rectangle)", detail: "1 garis masuk, 1 garis keluar — untuk assignment & kalkulasi." },
      { term: "Decision (Diamond)", detail: "1 garis masuk, 2 garis keluar (True/Yes & False/No)." },
      { term: "Infinite Loop Bug", detail: "Cek apakah counter loop (misal i = i + 1) benar-benar ada di dalam alur loop!" },
      { term: "Bubble Sort Pass-1", detail: "Elemen terbesar pasti pindah ke indeks terakhir." },
    ],
  },
  {
    id: "basics-io",
    issueNumber: "02",
    title: "Dasar Python, Variabel & I/O",
    subtitle: "Jebakan input(), print(sep/end), f-string & dynamic typing",
    examWeight: "~13% UAS",
    accentTag: "FUNDAMENTALS",
    summary:
      "Terlihat simpel, tapi bab ini penuh jebakan khas Python: input() selalu string, print() punya parameter sep & end, f-string alignment, dan built-in name shadowing.",
    sections: [
      {
        heading: "Jebakan input() & String Repetition",
        body: "Di Python (termasuk Google Colab), input() SELALU mengembalikan tipe str, meskipun user mengetik angka. Jika tidak di-cast dengan int() atau float(), perkalian string dengan int akan mengulang teksnya!",
        code: `x = input("Masukkan angka: ")  # user ketik 10 -> x = "10"
y = 5
print(x * y)  # bukan 50, melainkan "10" diulang 5 kali!`,
        output: "1010101010",
        trap: "Untuk operasi matematika, selalu bungkus dengan int(input(...)) atau float(input(...)).",
      },
      {
        heading: "Formatting print() & f-String",
        body: "Parameter sep mengatur pemisah antar argumen (default spasi ' '), sedangkan end mengatur karakter penutup (default newline '\\n'). Di f-string, :<10 artinya rata kiri lebar 10 karakter, :.1f artinya 1 angka di belakang koma (dibulatkan).",
        code: `print("The value is:", 5 * 2, sep="|", end="!")
print(" Done")

nama = "Budi"
skor = 85.678
print(f"Siswa {nama:<10} mendapat nilai {skor:.1f}")`,
        output: `The value is:|10! Done
Siswa Budi       mendapat nilai 85.7`,
        trap: "sep tidak memengaruhi spasi di dalam string; end='!' membuat print berikutnya nyambung di baris yang sama.",
      },
      {
        heading: "Aturan Penamaan, snake_case & Shadowing Built-in",
        body: "Nama variabel tidak boleh diawali angka, tidak boleh pakai strip (-), dan tidak boleh memakai reserved keyword (seperti class, for, if). Konvensi Python adalah snake_case (contoh: nilai_akhir). Namun nama fungsi built-in seperti list BUKAN keyword, jadi bisa di-reassign tanpa error!",
        code: `list = [1, 2, 3]
list = 5
print(list)  # Valid! Tidak error karena 'list' bukan keyword`,
        output: "5",
      },
    ],
    cheatSheet: [
      { term: "input()", detail: "Selalu return str. Cast dengan int() / float() untuk hitung." },
      { term: "sep & end", detail: "sep memisahkan argumen; end mengganti newline di akhir print." },
      { term: "f'{x:<10}' & ':.1f'", detail: "Rata kiri lebar 10 karakter; float dibulatkan 1 desimal." },
      { term: "In-place Swap", detail: "a=a+b; b=a-b; a=a-b menukar nilai a dan b tanpa variabel tambahan." },
    ],
  },
  {
    id: "conditionals",
    issueNumber: "03",
    title: "Logika Boolean & Percabangan",
    subtitle: "and/or/not, membership in, nested if, & chained ternary",
    examWeight: "~10% UAS",
    accentTag: "LOGIC FLOW",
    summary:
      "UAS sangat suka menguji prioritas operator boolean (not > and > or), nested if-elif-else, serta soal reverse-tracing: 'Input apa yang bikin output jadi X?'",
    sections: [
      {
        heading: "Urutan Prioritas Boolean & Membership",
        body: "Ingat urutan evaluasi: tanda kurung () paling dulu, lalu not, lalu and, terakhir or. Operator in dan not in mengecek substring pada string (case-sensitive!).",
        code: `a, b, c = True, False, True
if not (a or b) and c:
    print("X")
elif a and (not b or c):
    print("Y")
else:
    print("Z")`,
        output: "Y",
        trap: "Pada if / elif / else, begitu satu cabang True (walaupun di dalamnya ada nested if yang masuk else), cabang elif di luar TIDAK akan pernah dicek!",
      },
      {
        heading: "Chained Ternary Operator",
        body: "Python mendukung ekspresi kondisional satu baris yang dirangkai dari kiri ke kanan. Baca pelan-pelan: nilai_jika_true if kondisi else nilai_jika_false.",
        code: `nilai = 80
hasil = "A" if nilai > 85 else "B" if nilai > 70 else "C"
print(hasil)`,
        output: "B",
      },
    ],
    cheatSheet: [
      { term: "Prioritas Boolean", detail: "() → not → and → or" },
      { term: "if terpisah vs elif", detail: "Banyak 'if' sejajar dicek SEMUA; 'elif' berhenti di yang pertama True." },
      { term: "'a' in 'cat'", detail: "True — mengecek keberadaan substring di dalam string." },
      { term: "Ternary", detail: "A if cond1 else B if cond2 else C" },
    ],
  },
  {
    id: "loops",
    issueNumber: "04",
    title: "Perulangan (for, while & Pola)",
    subtitle: "range(), break, continue, while-else/for-else, & nested loops",
    examWeight: "~18% UAS (TERBESAR!)",
    accentTag: "HIGH FREQUENCY",
    summary:
      "Bab dengan bobot TERBESAR di UAS! Pahami betul batas stop pada range() yang eksklusif, perilaku unik while-else & for-else saat ketemu break, serta tracing nested loop.",
    sections: [
      {
        heading: "range(start, stop, step) & Batas Eksklusif",
        body: "range(3, 10, 2) menghasilkan 3, 5, 7, 9 (angka 10 tidak ikut). Semua argumen range() WAJIB integer — jika diisi float akan memunculkan TypeError!",
        code: `total = 0
for i in range(3, 10, 2):
    total = total + 2 - i
print(total)`,
        output: "-16",
        trap: "Hati-hati: range(1, 4) hanya menghasilkan 1, 2, 3 (3 iterasi, bukan 4).",
      },
      {
        heading: "Rahasia while-else & for-else di Python",
        body: "Python punya fitur khas: blok else pada loop HANYA dieksekusi jika loop selesai secara normal (kondisi menjadi False / habis iterasi) dan TIDAK dihentikan oleh break!",
        code: `for i in range(2, 6):
    for j in range(2, i):
        if i % j == 0:
            break
    else:
        print(i, end=" ")  # jalan jika tidak kena break (bilangan prima!)`,
        output: "2 3 5 ",
        trap: "Banyak mahasiswa mengira while-else itu SyntaxError. Padahal 100% VALID di Python!",
      },
      {
        heading: "continue vs break & Pola Bintang",
        body: "continue melompati sisa kode di iterasi sekarang lalu lanjut ke iterasi berikutnya. break langsung keluar total dari loop terdekat. Di pola bintang, '*' * i mencetak bintang sebanyak i buah rata kiri.",
        code: `x = 10
while x > 0:
    x -= 2
    if x == 4:
        continue
    print(x, end=" ")`,
        output: "8 6 2 0 ",
      },
    ],
    cheatSheet: [
      { term: "range(a, b, s)", detail: "Mulai di a, berhenti SEBELUM b, lompat sebesar s. Wajib int!" },
      { term: "while-else / for-else", detail: "Valid! Blok else jalan HANYA kalau loop selesai tanpa break." },
      { term: "continue", detail: "Skip sisa iterasi saat ini, langsung cek kondisi loop lagi." },
      { term: "break", detail: "Hentikan loop terdalam seketika (blok else ikut dilewati)." },
    ],
  },
  {
    id: "lists",
    issueNumber: "05",
    title: "Struktur Data: List & Slicing",
    subtitle: "Negative-step slicing, mutability, shallow copy & sort(key=lambda)",
    examWeight: "~10% UAS",
    accentTag: "DATA STRUCTURES",
    summary:
      "Soal List di UAS hampir selalu menyerang dua titik rawan: slicing dengan step negatif (seperti [4:1:-1] atau [-2:0:-2]) dan efek shallow copy pada nested list.",
    sections: [
      {
        heading: "Slicing dengan Step Negatif",
        body: "Formatnya list[start:stop:step]. Jika step negatif, pembacaan berjalan dari KANAN ke KIRI, mulai dari start dan berhenti SEBELUM stop!",
        code: `data = [10, 20, 30, 40, 50, 60]
print(data[4:1:-1])   # indeks 4, 3, 2 (stop di 1, tidak ikut!)
print(data[-2:0:-2])  # indeks 4 (-2), lalu 2 (stop di 0, tidak ikut!)`,
        output: `[50, 40, 30]
[50, 30]`,
        trap: "Jika stop dikosongkan seperti data[-2::-2], indeks 0 IKUT terbaca ([50, 30, 10])!",
      },
      {
        heading: "Shallow Copy pada Nested List & Operator +",
        body: "list2 = list(list1) membuat salinan baru hanya di level terluar. Elemen list di dalamnya (nested list) MASIH menunjuk objek memori yang sama! Sebaliknya, operator + membuat list baru sehingga pop() di list1 tidak memengaruhi hasil gabungan.",
        code: `list1 = [1, [2, 3], 4]
list2 = list(list1)  # Shallow copy!
list2[0] = 100       # Tidak ubah list1
list2[1][0] = 99     # IKUT mengubah list1[1][0]!
print(list1)`,
        output: "[1, [99, 3], 4]",
        trap: "Ubah elemen primitif (int/str) di shallow copy aman, tapi mutasi nested list di dalamnya akan bocor ke list asli!",
      },
      {
        heading: "Sorting dengan key=lambda",
        body: "Untuk mengurutkan list of tuples berdasarkan elemen kedua (indeks 1), gunakan parameter key=lambda x: x[1].",
        code: `data = [(1, 3), (4, 1), (2, 2)]
data.sort(key=lambda x: x[1])
print(data)`,
        output: "[(4, 1), (2, 2), (1, 3)]",
      },
    ],
    cheatSheet: [
      { term: "a[start:stop:step]", detail: "stop selalu EKSKLUSIF. Step negatif berjalan mundur." },
      { term: "list(a) / a[:]", detail: "Shallow copy: nested list di dalamnya tetap berbagi referensi!" },
      { term: "a + b", detail: "Membuat list baru (independen dari a dan b)." },
      { term: "sort(key=lambda x: x[1])", detail: "Urutkan in-place berdasarkan elemen ke-2 tiap item." },
    ],
  },
  {
    id: "tuples-dicts",
    issueNumber: "06",
    title: "Tuple & Dictionary",
    subtitle: "Immutability, list di dalam tuple, .items()/.values(), & .update()",
    examWeight: "~12% UAS",
    accentTag: "COLLECTIONS",
    summary:
      "Tuple itu immutable — tapi list yang ada di DALAM tuple tetap bisa dimutasi! Di Dictionary, pahami beda iterasi default (keys) vs .values() vs .items(), plus .update().",
    sections: [
      {
        heading: "Tuple: Precedence + vs * & List di Dalam Tuple",
        body: "Operator * pada tuple dievaluasi lebih dulu daripada +. Dan meskipun tuple tidak bisa diubah elemennya secara langsung, jika elemennya adalah list, isi list tersebut BISA di-.append()!",
        code: `t1 = (1, 2, 3)
t2 = (3, 2, 1)
print(t1 + t2 * 2)  # t2*2 dulu, baru digabung t1

tup = (1, 2, [3, 4])
tup[2].append(5)    # TIDAK error! List-nya yang dimutasi
print(tup)`,
        output: `(1, 2, 3, 3, 2, 1, 3, 2, 1)
(1, 2, [3, 4, 5])`,
        trap: "Jangan terkecoh memilih TypeError saat ada tup[2].append(5) — yang dilarang itu assignment ulang tup[2] = ...!",
      },
      {
        heading: "Dictionary: Iterasi, Nested Access & .update()",
        body: "Iterasi `for x in my_dict:` secara default hanya mengambil KEY-nya. Pakai .values() untuk nilai, dan .items() untuk pasangan (key, value). Method d1.update(d2) menimpa key yang sama dan menambah key baru.",
        code: `d1 = {"a": 1, "b": 2}
d2 = {"b": 3, "c": 4}
d1.update(d2)
print(d1)

nested = {"a": 1, "b": {"x": 10, "y": 20}}
print(nested["b"]["y"])`,
        output: `{'a': 1, 'b': 3, 'c': 4}
20`,
      },
    ],
    cheatSheet: [
      { term: "Tuple (1, 2, 3)", detail: "Pakai kurung biasa (), immutable, mendukung indexing & slicing." },
      { term: "for k in d:", detail: "Default mengiterasi KEYS saja, bukan values." },
      { term: "for k, v in d.items():", detail: "Cara standar mengambil key sekaligus value." },
      { term: "d1.update(d2)", detail: "Gabung d2 ke d1; key duplikat ditimpa nilai dari d2." },
    ],
  },
  {
    id: "functions",
    issueNumber: "07",
    title: "Fungsi, Scope & Rekursi",
    subtitle: "Mutable default trap, implicit None, *args, lambda, & recursion",
    examWeight: "~12% UAS",
    accentTag: "FUNCTIONS",
    summary:
      "Kumpulan soal jebakan klasik Python! Pastikan kamu hafal efek mutable default argument (daftar=[]), fungsi tanpa return yang menghasilkan None, local shadowing, dan tracing rekursi.",
    sections: [
      {
        heading: "Jebakan Mutable Default Argument & Implicit None",
        body: "Default parameter di Python dievaluasi SEKALI saat fungsi didefinisikan, bukan tiap kali dipanggil! Jadi `daftar=[]` akan terus menyimpan elemen dari pemanggilan sebelumnya. Sementara itu, jika eksekusi fungsi selesai tanpa menyentuh `return`, Python otomatis mengembalikan `None`.",
        code: `def tambah(item, daftar=[]):
    daftar.append(item)
    return daftar

print(tambah("A"))  # ['A']
print(tambah("B"))  # ['A', 'B'] <- list yang sama dipakai lagi!

def max_val(a, b):
    if a > b:
        return a
print(max_val(5, 10))  # None!`,
        output: `['A']
['A', 'B']
None`,
        trap: "Soal tambah('A') lalu tambah('B') keluar persis di UAS! Jawabannya ['A'] dan ['A', 'B'], bukan ['B'].",
      },
      {
        heading: "Local vs Global Scope, *args & Lambda",
        body: "Assign variabel `x = 10` di dalam fungsi menciptakan variabel LOKAL baru tanpa mengubah variabel global `x` (kecuali pakai keyword `global x`). Parameter `*args` menampung argumen posisional tak terbatas dalam bentuk tuple.",
        code: `x = 5
def change_x():
    x = 10  # hanya lokal!
change_x()
print(x)    # tetap 5

pangkat = lambda a, b: a ** b
print(pangkat(5, 4))  # 625`,
        output: `5
625`,
      },
      {
        heading: "Tracing Rekursi (Faktorial & Accumulator)",
        body: "Saat tracing fungsi rekursif, tulis tiap panggilan sampai menyentuh base case, lalu hitung mundur (atau langsung bawa akumulatornya).",
        code: `def fun(n):
    if n == 1:
        return 1
    return n * fun(n - 1)

print(fun(4))  # 4 * 3 * 2 * 1 = 24`,
        output: "24",
      },
    ],
    cheatSheet: [
      { term: "daftar=[] default", detail: "Dibuat sekali saat def; mutasinya terbawa ke call berikutnya!" },
      { term: "Implicit return", detail: "Fungsi yang tidak mencapai return akan mengembalikan None." },
      { term: "*args", detail: "Menerima jumlah argumen posisional tak terbatas sebagai tuple." },
      { term: "Local shadowing", detail: "Assignment di dalam fungsi tidak mengubah variabel global." },
    ],
  },
  {
    id: "oop",
    issueNumber: "08",
    title: "Object-Oriented Programming (OOP)",
    subtitle: "__init__, self, Class vs Instance Attribute, & Object Aliasing",
    examWeight: "~15% UAS",
    accentTag: "OBJECTS & CLASSES",
    summary:
      "OOP sangat sering muncul di paruh kedua UAS! Fokus utamanya: peran self & __init__, perbedaan Class Attribute vs Instance Attribute, cara memanggil method, dan object reference aliasing.",
    sections: [
      {
        heading: "Class, __init__ & Parameter self",
        body: "`__init__` adalah constructor yang otomatis dipanggil saat objek baru dibuat (`my_car = Car('Tesla')`). Parameter `self` merujuk pada instance objek yang sedang aktif.",
        code: `class Person:
    def __init__(self, name):
        self.name = name

p = Person("Rina")
print(p.name)`,
        output: "Rina",
        trap: "Instansiasi di Python cukup `Car('Tesla')` — TIDAK pakai keyword `new` seperti Java/JS!",
      },
      {
        heading: "Class Attribute vs Instance Attribute",
        body: "Class Attribute didefinisikan langsung di dalam tubuh class dan dibagi bersama (shared) oleh semua objek. Instance Attribute didefinisikan via `self.nama` dan unik per objek. Mengubah `obj.attr = ...` membuat instance attribute baru pada objek itu saja (menutupi class attribute).",
        code: `class A:
    angka = 0  # Class attribute (shared)
    def __init__(self):
        A.angka += 1

x = A()
y = A()
z = A()
print(x.angka)  # 3 (semua objek melihat A.angka yang sama!)`,
        output: "3",
        trap: "Kalau `s1.os = 'HarmonyOS'` di-set setelah `Smartphone.os = 'iOS'`, maka `s1.os` jadi 'HarmonyOS' tapi `s2.os` dan `Smartphone.os` tetap 'iOS'.",
      },
      {
        heading: "Object Aliasing & Pemanggilan Method",
        body: "Menulis `k2 = k1` TIDAK meng-copy objek — keduanya menunjuk ke objek yang SAMA di memori. Untuk method `def tambah(self, x, y)`, pemanggilan valid adalah `obj.tambah(5, 3)` ATAU `Hitung.tambah(obj, 5, 3)`, sedangkan `Hitung.tambah(5, 3)` akan error karena kurang argumen `self`!",
        code: `class Kotak:
    def __init__(self, isi):
        self.isi = isi

k1 = Kotak(10)
k2 = k1        # Aliasing! Referensi objek yang sama
k2.isi = 20
print(k1.isi)  # Ikut berubah jadi 20!`,
        output: "20",
      },
    ],
    cheatSheet: [
      { term: "Encapsulation", detail: "Membungkus data (atribut) & perilaku (method) jadi satu unit class." },
      { term: "__init__(self, ...)", detail: "Dipanggil otomatis saat objek baru diinstansiasi." },
      { term: "Class vs Instance Attr", detail: "Class attr dishare semua objek; instance attr (self.x) milik tiap objek." },
      { term: "Hitung.tambah(5, 3)", detail: "SALAH! Harus obj.tambah(5, 3) atau Hitung.tambah(obj, 5, 3)." },
    ],
  },
];
