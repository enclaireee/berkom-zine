import { QuizQuestion } from "@/types/quiz";

export const CURATED_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // 1. FLOWCHART & PSEUDOCODE
  // =========================================================
  {
    id: "cur-fc-1",
    topic: "flowchart",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #19",
    prompt:
      "Perhatikan flowchart akumulasi kuadrat bilangan ganjil di bawah. Jika user memasukkan N = 5, berapakah nilai X yang dicetak di akhir?",
    flowchartId: "odd-squares",
    placeholder: "Ketik angka hasil cetak X...",
    expectedOutputs: ["35"],
    hint: "Telusuri nilai i = 1, 3, 5. Setiap iterasi tambahkan i * i ke X.",
    explanation: {
      summary:
        "Flowchart memulai dengan X = 0 dan i = 1. Selama i <= 5, X ditambah i*i dan i naik 2 (bilangan ganjil).",
      traceTable: {
        headers: ["Iterasi", "i <= 5?", "X baru = X + (i*i)", "i baru = i + 2"],
        rows: [
          ["Awal", "-", "0", "1"],
          ["1", "1 <= 5 (Yes)", "0 + 1 = 1", "3"],
          ["2", "3 <= 5 (Yes)", "1 + 9 = 10", "5"],
          ["3", "5 <= 5 (Yes)", "10 + 25 = 35", "7"],
          ["4", "7 <= 5 (No)", "Keluar → Print 35", "-"],
        ],
      },
      uasTrap:
        "Perhatikan kondisi i <= N (inklusif), jadi i = 5 masih ikut dihitung sebelum berhenti di i = 7!",
    },
  },
  {
    id: "cur-fc-2",
    topic: "flowchart",
    type: "mcq",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #9",
    prompt:
      "Flowchart di bawah bertujuan mencetak pola segitiga angka untuk n = 5 menggunakan outer loop (i <= n) dan inner loop (j <= i). Apa kesalahan logika utama pada flowchart tersebut?",
    flowchartId: "triangle-bug",
    options: [
      { id: "a", label: "Kondisi j <= i seharusnya j < i" },
      {
        id: "b",
        label: "Tidak ada increment i = i + 1 setelah inner loop selesai, sehingga terjadi infinite loop",
      },
      { id: "c", label: "Inisialisasi j = 1 seharusnya berada di luar outer loop" },
      { id: "d", label: "Simbol PRINT(j) seharusnya menggunakan persegi panjang" },
    ],
    correctOptionId: "b",
    explanation: {
      summary:
        "Setelah inner loop (j <= i) selesai (cabang No), alur langsung mencetak newline lalu kembali ke pengecekan i <= n tanpa pernah menaikkan nilai i. Akibatnya i tetap 1 selamanya (infinite loop).",
      uasTrap:
        "Di soal debugging flowchart UAS, selalu cek 3 hal: inisialisasi awal, kondisi decision, dan update counter!",
    },
  },
  {
    id: "cur-fc-3",
    topic: "flowchart",
    type: "mcq",
    difficulty: "easy",
    uasTag: "Adaptasi UAS #12",
    prompt:
      'Dalam menyusun flowchart, simbol mana yang paling tepat untuk langkah "Inisialisasi variabel Total = 0" beserta jumlah garis alir (flow lines) yang terhubung dengannya?',
    options: [
      { id: "a", label: "Process (Persegi panjang) — 1 garis masuk, 1 garis keluar" },
      { id: "b", label: "Input/Output (Jajar genjang) — 1 garis masuk, 1 garis keluar" },
      { id: "c", label: "Decision (Belah ketupat) — 1 garis masuk, 2 garis keluar" },
      { id: "d", label: "Terminator (Oval) — 0 garis masuk, 1 garis keluar" },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "Inisialisasi variabel (Total = 0) adalah proses assignment internal, bukan membaca input user. Karena itu wajib memakai simbol Process (persegi panjang) dengan 1 alur masuk dan 1 alur keluar.",
      keyTakeaway: "Process = assignment/hitung; Parallelogram = khusus input/output.",
    },
  },
  {
    id: "cur-fc-4",
    topic: "flowchart",
    type: "mcq",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #16",
    prompt:
      "Diberikan pseudocode Bubble Sort berikut dengan array awal A = [64, 34, 25, 12, 22]. Bagaimana isi array A TEPAT setelah iterasi outer-loop pertama (i = 0) selesai?",
    codeLanguage: "pseudocode",
    code: `FOR i FROM 0 TO length(A) - 2:
    FOR j FROM 0 TO length(A) - 2 - i:
        IF A[j] > A[j + 1]:
            SWAP A[j] AND A[j + 1]`,
    options: [
      { id: "a", label: "[34, 25, 12, 22, 64]", isCode: true },
      { id: "b", label: "[12, 22, 25, 34, 64]", isCode: true },
      { id: "c", label: "[34, 64, 25, 12, 22]", isCode: true },
      { id: "d", label: "[22, 12, 25, 34, 64]", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "Pada pass pertama (i = 0), angka 64 dibandingkan berturut-turut dengan 34, 25, 12, dan 22, lalu selalu ditukar ke kanan hingga berada di posisi terakhir.",
      traceTable: {
        headers: ["j", "Bandingkan", "Swap?", "State Array A"],
        rows: [
          ["0", "64 > 34", "Ya", "[34, 64, 25, 12, 22]"],
          ["1", "64 > 25", "Ya", "[34, 25, 64, 12, 22]"],
          ["2", "64 > 12", "Ya", "[34, 25, 12, 64, 22]"],
          ["3", "64 > 22", "Ya", "[34, 25, 12, 22, 64]"],
        ],
      },
      uasTrap: "Jangan langsung pilih array yang sudah terurut penuh! Soal cuma minta setelah pass pertama (i = 0).",
    },
  },

  // =========================================================
  // 2. DASAR PYTHON, VARIABEL & I/O
  // =========================================================
  {
    id: "cur-io-1",
    topic: "basics-io",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #26",
    prompt: "Apa output persis dari dua baris kode Python berikut?",
    code: `print("The value is:", 5 * 2, sep="|", end="!")
print(" Done")`,
    placeholder: "Ketik output persis (termasuk spasi & simbol)...",
    expectedOutputs: ["The value is:|10! Done"],
    hint: "sep mengganti pemisah antar argumen, sedangkan end mengganti newline di akhir print pertama.",
    explanation: {
      summary:
        'Argumen pertama ("The value is:") dan kedua (10) dipisahkan oleh "|", lalu diakhiri "!" tanpa pindah baris. Print kedua langsung menyambung " Done" di baris yang sama.',
      keyTakeaway: 'Hasil gabungan: "The value is:" + "|" + "10" + "!" + " Done" = The value is:|10! Done',
    },
  },
  {
    id: "cur-io-2",
    topic: "basics-io",
    type: "mcq",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #10",
    prompt:
      "Jika user mengetik angka 10 saat menjalankan program berikut, apa yang akan tercetak di layar?",
    code: `x = input("Masukkan angka: ")
y = 5
print(x * y)`,
    options: [
      { id: "a", label: "50", isCode: true },
      { id: "b", label: "1010101010", isCode: true },
      { id: "c", label: "TypeError", isCode: true },
      { id: "d", label: "10 10 10 10 10", isCode: true },
    ],
    correctOptionId: "b",
    explanation: {
      summary:
        'Fungsi input() selalu menghasilkan string, jadi x bernilai "10" (str). Di Python, operator * antara str dan int melakukan string repetition: "10" diulang 5 kali tanpa spasi -> "1010101010".',
      uasTrap: "Banyak yang mengira ini TypeError atau 50! Padahal str * int adalah operasi yang 100% valid di Python.",
    },
  },
  {
    id: "cur-io-3",
    topic: "basics-io",
    type: "true-false",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #15",
    prompt:
      "Kode berikut akan menghasilkan SyntaxError atau TypeError karena `list` adalah kata kunci (reserved keyword) di Python:\n\n```python\nlist = [1, 2, 3]\nlist = 5\nprint(list)\n```",
    code: `list = [1, 2, 3]
list = 5
print(list)`,
    correctAnswer: false,
    explanation: {
      summary:
        "SALAH! Kode berjalan mulus dan mencetak 5. `list` adalah nama fungsi/tipe built-in, BUKAN reserved keyword (berbeda dengan `class`, `for`, `if`). Jadi Python mengizinkan kamu menimpa (shadow) nama `list`, meski tidak disarankan.",
      uasTrap: "Bedakan reserved keywords (seperti class, def, return) dengan built-in names (list, str, sum, max).",
    },
  },
  {
    id: "cur-io-4",
    topic: "basics-io",
    type: "mcq",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #33",
    prompt:
      "Perhatikan f-string berikut. Manakah output yang tepat (tanda · mewakili 1 spasi)?",
    code: `nama = "Budi"
skor = 85.678
print(f"Siswa {nama:<10} mendapat nilai {skor:.1f}")`,
    options: [
      { id: "a", label: "Siswa Budi······ mendapat nilai 85.7", isCode: true },
      { id: "b", label: "Siswa ······Budi mendapat nilai 85.7", isCode: true },
      { id: "c", label: "Siswa Budi······ mendapat nilai 85.6", isCode: true },
      { id: "d", label: "Siswa Budi mendapat nilai 85.68", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        'Format `:<10` berarti rata kiri (left-aligned) dengan total lebar 10 karakter. "Budi" punya 4 huruf, jadi ditambah 6 spasi di sebelah kanan. Format `:.1f` membulatkan 85.678 ke 1 angka desimal menjadi 85.7.',
      keyTakeaway: "< = rata kiri, > = rata kanan, ^ = rata tengah; .1f membulatkan, bukan memotong!",
    },
  },
  {
    id: "cur-io-5",
    topic: "basics-io",
    type: "code-editor",
    difficulty: "easy",
    uasTag: "Latihan Editor • Pola UAS #33 & #15",
    prompt:
      'Lengkapi kode Python di editor agar mencetak tepat `Data: 1 | 2 | 3` menggunakan parameter `sep` pada `print()`!',
    starterCode: `# Cetak tepat: Data: 1 | 2 | 3
print("Data:", end=" ")
# Lengkapi baris di bawah ini:
print(1, 2, 3, sep=___)
`,
    solutionCode: `print("Data:", end=" ")
print(1, 2, 3, sep=" | ")`,
    expectedStdout: "Data: 1 | 2 | 3",
    fallbackPatterns: ['sep\\s*=\\s*["\'] \\| ["\']'],
    hint: 'Ganti ___ dengan string " | " (ada spasi sebelum dan sesudah tanda |).',
    explanation: {
      summary:
        'Print pertama mencetak "Data: " tanpa pindah baris (end=" "). Print kedua mencetak 1, 2, 3 dengan pemisah " | " sehingga gabungannya menjadi Data: 1 | 2 | 3.',
    },
  },

  // =========================================================
  // 3. BOOLEAN & PERCABANGAN
  // =========================================================
  {
    id: "cur-cond-1",
    topic: "conditionals",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #11",
    prompt: "Telusuri percabangan nested if-elif-else berikut. Apa outputnya?",
    code: `x = 10
y = 5
if x > 5:
    if y > 5:
        print("A")
    else:
        print("B")
elif x == 10:
    print("C")
else:
    print("D")`,
    placeholder: "Ketik huruf output (A / B / C / D)...",
    expectedOutputs: ["B"],
    explanation: {
      summary:
        'Karena x = 10 > 5 bernilai True, program masuk ke blok if pertama. Di dalam, y > 5 (5 > 5) bernilai False, sehingga mencetak "B". Cabang `elif x == 10` TIDAK dicek lagi karena blok if terluar sudah dieksekusi!',
      uasTrap: "Meskipun x == 10 juga benar, `elif` hanya dicek jika `if` di atasnya False.",
    },
  },
  {
    id: "cur-cond-2",
    topic: "conditionals",
    type: "mcq",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #36",
    prompt:
      'Agar program berikut mencetak `"large area"`, nilai `area` manakah yang tepat?',
    code: `threshold = 150
if area <= threshold * 0.8:
    print("small area")
elif area <= threshold * 1.5:
    print("medium area")
elif area <= threshold * 1.8:
    print("large area")
else:
    print("very large area")`,
    options: [
      { id: "a", label: "180", isCode: true },
      { id: "b", label: "225", isCode: true },
      { id: "c", label: "228", isCode: true },
      { id: "d", label: "275", isCode: true },
    ],
    correctOptionId: "c",
    explanation: {
      summary:
        'Hitung batasnya: 150 * 0.8 = 120, 150 * 1.5 = 225, dan 150 * 1.8 = 270. Jadi "large area" tercetak saat 225 < area <= 270. Nilai yang masuk rentang itu adalah 228!',
      uasTrap: "225 masih masuk ke `medium area` karena operatornya `<=` (kurang dari sama dengan)!",
    },
  },
  {
    id: "cur-cond-3",
    topic: "conditionals",
    type: "predict-output",
    difficulty: "easy",
    uasTag: "Adaptasi UAS #14",
    prompt: "Apa output dari ekspresi chained ternary berikut?",
    code: `nilai = 80
hasil = "A" if nilai > 85 else "B" if nilai > 70 else "C"
print(hasil)`,
    placeholder: "Ketik output...",
    expectedOutputs: ["B"],
    explanation: {
      summary:
        'Cek kondisi pertama: nilai > 85 (80 > 85) -> False, lanjut ke cabang else. Di sana ada kondisi kedua: nilai > 70 (80 > 70) -> True, sehingga hasilnya "B".',
    },
  },
  {
    id: "cur-cond-4",
    topic: "conditionals",
    type: "mcq",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #18",
    prompt:
      'Nilai string `room` manakah yang menyebabkan kode berikut HANYA mencetak `"confused"` dan `"confined"`?',
    code: `if "oo" in room and "l" in room:
    print("cool")
if "e" in room and "s" in room:
    print("serious")
if "f" in room or "u" in room:
    print("confused")
if "a" in room and not "e" in room:
    print("fashion")
if "c" in room and "d" in room:
    print("confined")`,
    options: [
      { id: "a", label: '"cloud"', isCode: true },
      { id: "b", label: '"closed"', isCode: true },
      { id: "c", label: '"cafed"', isCode: true },
      { id: "d", label: '"cooled"', isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        'Cek `"cloud"`: tidak punya "oo" (skip cool), tidak punya "e"/"s" (skip serious), punya "u" (cetak confused!), tidak punya "a" (skip fashion), punya "c" dan "d" (cetak confined!).',
      keyTakeaway: "Karena semuanya `if` terpisah (bukan `elif`), setiap kondisi dievaluasi secara independen.",
    },
  },

  // =========================================================
  // 4. PERULANGAN (FOR, WHILE, POLA)
  // =========================================================
  {
    id: "cur-loop-1",
    topic: "loops",
    type: "mcq",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #1 & #2",
    prompt:
      "Kapan blok `else` pada struktur perulangan `while ... else:` di Python dieksekusi?",
    code: `n = 3
while n > 0:
    print(n)
    n -= 1
else:
    print("Selesai")`,
    options: [
      { id: "a", label: "Saat kondisi while selesai secara normal (menjadi False) tanpa terkena break" },
      { id: "b", label: "Hanya saat loop dihentikan paksa dengan perintah break" },
      { id: "c", label: "Kode di atas tidak valid (SyntaxError) karena else hanya untuk if" },
      { id: "d", label: "Selalu dijalankan setelah loop, baik lewat break maupun selesai normal" },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "Di Python, `while-else` dan `for-else` adalah sintaks yang 100% VALID. Blok `else` berjalan jika dan hanya jika loop berhenti secara alami (bukan karena `break`).",
      uasTrap: "Jebakan favorit UAS! Jangan pernah pilih SyntaxError untuk `while-else` atau `for-else`.",
    },
  },
  {
    id: "cur-loop-2",
    topic: "loops",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #23",
    prompt:
      "Telusuri `while` loop dengan `continue` berikut. Ketik outputnya (pisahkan angka dengan 1 spasi):",
    code: `x = 10
while x > 0:
    x -= 2
    if x == 4:
        continue
    print(x, end=" ")`,
    placeholder: "Contoh: 8 6 2 0",
    expectedOutputs: ["8 6 2 0"],
    explanation: {
      summary:
        "x dikurangi 2 di awal tiap iterasi. Saat x menjadi 4, `continue` melewati `print(x)`. Perhatikan bahwa saat x = 2, loop masih jalan lalu x menjadi 0 dan 0 ikut tercetak!",
      traceTable: {
        headers: ["Cek x > 0", "x -= 2", "x == 4?", "Output"],
        rows: [
          ["10 > 0 (Ya)", "8", "Tidak", "8"],
          ["8 > 0 (Ya)", "6", "Tidak", "6"],
          ["6 > 0 (Ya)", "4", "Ya (skip!)", "-"],
          ["4 > 0 (Ya)", "2", "Tidak", "2"],
          ["2 > 0 (Ya)", "0", "Tidak", "0"],
          ["0 > 0 (Tidak)", "Stop", "-", "-"],
        ],
      },
      uasTrap: "Banyak yang lupa angka 0 ikut tercetak karena pengurangan `x -= 2` dilakukan SEBELUM `print(x)`!",
    },
  },
  {
    id: "cur-loop-3",
    topic: "loops",
    type: "spot-bug",
    difficulty: "easy",
    uasTag: "Adaptasi UAS #3",
    prompt:
      "Klik langsung baris kode yang menyebabkan SyntaxError pada program countdown berikut:",
    codeLines: [
      "n = 5",
      "while n >= 0",
      "    print(n)",
      "    n -= 1",
      'print("Blast off!")',
    ],
    bugLineIndex: 1,
    fixSummary: "Tambahkan titik dua (`:`) di akhir baris `while n >= 0:`.",
    explanation: {
      summary:
        "Baris 2 (`while n >= 0`) kehilangan tanda titik dua (`:`) yang wajib ada di akhir header `while`, `for`, `if`, `def`, dan `class` di Python.",
    },
  },
  {
    id: "cur-loop-4",
    topic: "loops",
    type: "predict-output",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #19 (Paket 2)",
    prompt:
      "Telusuri nested `for-else` berikut! Ketik angka-angka yang tercetak (pisahkan dengan spasi):",
    code: `for i in range(1, 8):
    for j in range(2, i):
        if i % j == 0:
            break
    else:
        print(i, end=" ")`,
    placeholder: "Contoh: 1 2 3 5 7",
    expectedOutputs: ["1 2 3 5 7"],
    hint: "Untuk i = 1 dan i = 2, range(2, i) kosong sehingga inner loop selesai tanpa break!",
    explanation: {
      summary:
        "Inner loop mengecek apakah `i` punya pembagi `j` antara 2 sampai `i-1`. Jika tidak ada yang habis membagi (tidak kena `break`), blok `else` jalan dan mencetak `i`. Untuk i = 1 dan 2, inner loop langsung selesai tanpa iterasi -> `else` tetap jalan! Untuk 4 dan 6, kena `break`.",
      traceTable: {
        headers: ["i", "range(2, i)", "Kena break?", "Cetak?"],
        rows: [
          ["1", "kosong", "Tidak", "Ya → 1"],
          ["2", "kosong", "Tidak", "Ya → 2"],
          ["3", "2", "Tidak", "Ya → 3"],
          ["4", "2, 3", "Ya (j=2)", "Tidak"],
          ["5", "2, 3, 4", "Tidak", "Ya → 5"],
          ["6", "2, 3, 4, 5", "Ya (j=2)", "Tidak"],
          ["7", "2..6", "Tidak", "Ya → 7"],
        ],
      },
      uasTrap: "Angka 1 ikut tercetak karena `range(2, 1)` kosong sehingga inner loop berakhir normal dan masuk `else`!",
    },
  },
  {
    id: "cur-loop-5",
    topic: "loops",
    type: "multi-select",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #11 (Paket 2)",
    prompt:
      "Perhatikan fungsi `mystery(n)` berikut. Pilih SEMUA pernyataan yang BENAR mengenai berapa kali `Value` di-update:",
    code: `def mystery(n):
    Value = 0
    for i in range(-n, n, 2):
        Value = Value + 0.5
    return Value`,
    options: [
      { id: "a", label: "Jika n adalah bilangan bulat positif, Value di-update tepat sebanyak n kali" },
      { id: "b", label: "Jika n bukan integer (misal float 3.5), range() akan memunculkan TypeError" },
      { id: "c", label: "Jika n = 0 atau negatif, loop tidak berjalan sama sekali (0 kali)" },
      { id: "d", label: "Value selalu di-update sebanyak 2 * n kali" },
    ],
    correctOptionIds: ["a", "b", "c"],
    explanation: {
      summary:
        "Panjang rentang dari `-n` ke `n` adalah `2n`, dan karena step = 2, jumlah iterasinya adalah `2n / 2 = n` (untuk n integer positif). Jika n float -> `TypeError` karena `range()` hanya menerima int. Jika n <= 0 -> `range` kosong (0 iterasi).",
      uasTrap: "Di Moodle UAS, soal checkbox ('Select one or more') biasanya menyembunyikan edge-case tipe data seperti float di `range()`!",
    },
  },
  {
    id: "cur-loop-6",
    topic: "loops",
    type: "code-editor",
    difficulty: "medium",
    uasTag: "Latihan Editor • Pola UAS #20",
    prompt:
      "Lengkapi program deret aritmatika $a_n = a + (i) \\cdot d$ untuk mencetak 5 suku pertama dengan `a = 2`, `d = 3`, `n = 5` (masing-masing suku dipisahkan spasi).",
    starterCode: `a = 2
d = 3
n = 5

# Lengkapi baris for loop di bawah agar mencetak: 2 5 8 11 14
for ___ in ___:
    suku = a + i * d
    print(suku, end=" ")
`,
    solutionCode: `a = 2
d = 3
n = 5

for i in range(n):
    suku = a + i * d
    print(suku, end=" ")`,
    expectedStdout: "2 5 8 11 14",
    fallbackPatterns: ["for\\s+i\\s+in\\s+range\\s*\\(\\s*(n|5|0\\s*,\\s*(n|5))\\s*\\)"],
    hint: "Gunakan `for i in range(n):` supaya `i` bernilai 0, 1, 2, 3, 4.",
    explanation: {
      summary:
        "Dengan `for i in range(n):`, indeks `i` berjalan dari 0 sampai 4, sehingga `a + i * d` menghasilkan 2, 5, 8, 11, 14.",
    },
  },

  // =========================================================
  // 5. LIST & SLICING
  // =========================================================
  {
    id: "cur-list-1",
    topic: "lists",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #37",
    prompt:
      "Apa output dari slicing dengan step negatif berikut?",
    code: `data = [10, 20, 30, 40, 50, 60]
print(data[4:1:-1])`,
    placeholder: "Contoh: [50, 40, 30]",
    expectedOutputs: ["[50, 40, 30]", "[50,40,30]"],
    hint: "Indeks 4 = 50, mundur 1 per 1, berhenti SEBELUM indeks 1 (20 tidak ikut).",
    explanation: {
      summary:
        "Mulai di indeks 4 (`50`), lalu indeks 3 (`40`), lalu indeks 2 (`30`). Berhenti sebelum indeks 1 (`20`), sehingga outputnya `[50, 40, 30]`.",
      uasTrap: "Batas stop (indeks 1) selalu eksklusif — baik untuk step positif maupun negatif!",
    },
  },
  {
    id: "cur-list-2",
    topic: "lists",
    type: "mcq",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #31",
    prompt:
      "Diberikan `numbers = [10, 20, 30, 40, 50, 60]`. Slicing manakah yang menghasilkan tepat `[50, 30]`?",
    options: [
      { id: "a", label: "numbers[-2:0:-2]", isCode: true },
      { id: "b", label: "numbers[-2::-2]", isCode: true },
      { id: "c", label: "numbers[-1:0:-2]", isCode: true },
      { id: "d", label: "numbers[-2:1:-1]", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "`numbers[-2:0:-2]` mulai dari indeks -2 (yaitu 50), mundur 2 langkah ke indeks 2 (yaitu 30), lalu berhenti sebelum indeks 0 (10 tidak ikut). Kalau pakai `numbers[-2::-2]`, 10 ikut masuk (`[50, 30, 10]`).",
      uasTrap: "Beda satu angka `0` di posisi stop mengubah hasil antara `[50, 30]` vs `[50, 30, 10]`!",
    },
  },
  {
    id: "cur-list-3",
    topic: "lists",
    type: "predict-output",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #32",
    prompt:
      "Perhatikan shallow copy pada nested list berikut. Apa isi akhir `list1` yang dicetak?",
    code: `list1 = [1, [2, 3], 4]
list2 = list(list1)  # Shallow copy
list2[1][0] = 99
list2[0] = 100
print(list1)`,
    placeholder: "Contoh: [1, [99, 3], 4]",
    expectedOutputs: ["[1, [99, 3], 4]", "[1,[99,3],4]"],
    explanation: {
      summary:
        "`list(list1)` hanya menyalin container luar. Mengubah `list2[0] = 100` tidak memengaruhi `list1[0]`, TETAPI `list2[1]` dan `list1[1]` masih merujuk ke nested list `[2, 3]` yang sama! Jadi `list2[1][0] = 99` ikut mengubah `list1` menjadi `[1, [99, 3], 4]`.",
      uasTrap: "Ingat: shallow copy aman untuk elemen primitif (int/str), tapi bocor untuk mutable nested object (list/dict)!",
    },
  },
  {
    id: "cur-list-4",
    topic: "lists",
    type: "code-editor",
    difficulty: "medium",
    uasTag: "Latihan Editor • Pola UAS #6",
    prompt:
      "Urutkan list of tuples `data` secara ascending berdasarkan **elemen kedua** tiap tuple menggunakan `.sort()` dan `lambda`, lalu cetak hasilnya!",
    starterCode: `data = [(1, 3), (4, 1), (2, 2)]

# Urutkan berdasarkan elemen kedua (indeks 1):
data.sort(___)

print(data)
`,
    solutionCode: `data = [(1, 3), (4, 1), (2, 2)]
data.sort(key=lambda x: x[1])
print(data)`,
    expectedStdout: "[(4, 1), (2, 2), (1, 3)]",
    fallbackPatterns: ["key\\s*=\\s*lambda\\s+\\w+\\s*:\\s*\\w+\\[1\\]"],
    hint: "Isi argumen `.sort()` dengan `key=lambda x: x[1]`.",
    explanation: {
      summary:
        "Parameter `key` menerima fungsi yang mengambil nilai pembanding dari tiap item. `lambda x: x[1]` mengambil elemen kedua tiap tuple sehingga urutan menjadi `[(4, 1), (2, 2), (1, 3)]`.",
    },
  },

  // =========================================================
  // 6. TUPLE & DICTIONARY
  // =========================================================
  {
    id: "cur-td-1",
    topic: "tuples-dicts",
    type: "mcq",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #5",
    prompt: "Apa yang terjadi saat kode berikut dijalankan?",
    code: `tup = (1, 2, [3, 4])
tup[2].append(5)
print(tup)`,
    options: [
      { id: "a", label: "(1, 2, [3, 4, 5])", isCode: true },
      { id: "b", label: "TypeError: 'tuple' object does not support item assignment", isCode: true },
      { id: "c", label: "(1, 2, [3, 4], 5)", isCode: true },
      { id: "d", label: "AttributeError", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "Tuple memang immutable (referensi elemennya tidak bisa diganti), TETAPI elemen pada indeks 2 adalah sebuah `list` yang mutable! Memanggil `.append(5)` memodifikasi isi list tersebut tanpa mengganti referensi tuple-nya.",
      uasTrap: "Jebakan klasik UAS! Yang error itu `tup[2] = [3, 4, 5]`, bukan `tup[2].append(5)`.",
    },
  },
  {
    id: "cur-td-2",
    topic: "tuples-dicts",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #30",
    prompt:
      "Perhatikan operator `+` dan `*` pada tuple berikut. Apa output yang dicetak?",
    code: `tuple1 = (1, 2, 3)
tuple2 = (3, 2, 1)
result = tuple1 + tuple2 * 2
print(result)`,
    placeholder: "Contoh: (1, 2, 3, ...)",
    expectedOutputs: ["(1, 2, 3, 3, 2, 1, 3, 2, 1)", "(1,2,3,3,2,1,3,2,1)"],
    hint: "Operator `*` punya prioritas lebih tinggi dari `+`!",
    explanation: {
      summary:
        "Pertama `tuple2 * 2` dievaluasi menjadi `(3, 2, 1, 3, 2, 1)`, lalu digabung (`+`) di belakang `tuple1`, menghasilkan `(1, 2, 3, 3, 2, 1, 3, 2, 1)`.",
    },
  },
  {
    id: "cur-td-3",
    topic: "tuples-dicts",
    type: "multi-select",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #32 (Paket 2)",
    prompt:
      "Diberikan sebuah tuple bernama `numbers`. Pilih SEMUA baris header `for` loop yang VALID untuk mengiterasi elemen-elemen di dalam `numbers`:",
    options: [
      { id: "a", label: "for number in numbers:", isCode: true },
      { id: "b", label: "for i in numbers:", isCode: true },
      { id: "c", label: "for i in list(numbers):", isCode: true },
      { id: "d", label: "for numbers in tuple:", isCode: true },
    ],
    correctOptionIds: ["a", "b", "c"],
    explanation: {
      summary:
        "Nama variabel loop (`number` atau `i`) bebas, dan mengonversi ke `list(numbers)` juga tetap iterable. Yang salah hanya `for numbers in tuple:` karena `tuple` adalah tipe/class, bukan objek iterable.",
    },
  },
  {
    id: "cur-td-4",
    topic: "tuples-dicts",
    type: "mcq",
    difficulty: "easy",
    uasTag: "Adaptasi UAS #24 & #27",
    prompt:
      "Diberikan dictionary `my_dict = {'a': 1, 'b': 2}`. Bagaimana cara yang benar untuk mengiterasi `key` sekaligus `value` dalam satu loop?",
    options: [
      { id: "a", label: "for k, v in my_dict.items():", isCode: true },
      { id: "b", label: "for k, v in my_dict:", isCode: true },
      { id: "c", label: "for k, v in my_dict.values():", isCode: true },
      { id: "d", label: "for k, v in my_dict.keys():", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "Method `.items()` mengembalikan pasangan `(key, value)` untuk tiap entri dictionary. Jika hanya menulis `for k, v in my_dict:`, Python hanya mengeluarkan key sehingga unpacking 2 variabel akan error.",
    },
  },
  {
    id: "cur-td-5",
    topic: "tuples-dicts",
    type: "code-editor",
    difficulty: "medium",
    uasTag: "Latihan Editor • Pola UAS #37",
    prompt:
      "Lengkapi kode di editor untuk menjumlahkan seluruh **value** pada dictionary `numb_dict` dan mencetak totalnya (`11`).",
    starterCode: `numb_dict = {"number 1": 2, "number 2": 3, "number 3": 4, "number 4": 2}
numb_sum = 0

# Lengkapi loop untuk menjumlahkan semua value:
for val in ___:
    numb_sum += val

print(numb_sum)
`,
    solutionCode: `numb_dict = {"number 1": 2, "number 2": 3, "number 3": 4, "number 4": 2}
numb_sum = 0
for val in numb_dict.values():
    numb_sum += val
print(numb_sum)`,
    expectedStdout: "11",
    fallbackPatterns: ["numb_dict\\.values\\s*\\(\\s*\\)"],
    hint: "Gunakan method `.values()` pada `numb_dict`.",
    explanation: {
      summary:
        "`numb_dict.values()` mengambil semua nilai numerik (`2, 3, 4, 2`), lalu diakumulasi ke `numb_sum` hingga menjadi `11`.",
    },
  },

  // =========================================================
  // 7. FUNGSI, SCOPE & REKURSI
  // =========================================================
  {
    id: "cur-fn-1",
    topic: "functions",
    type: "mcq",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #2",
    prompt: "Apa output dari kode berikut? (Hati-hati dengan default argument!)",
    code: `def tambah(item, daftar=[]):
    daftar.append(item)
    return daftar

print(tambah("A"))
print(tambah("B"))`,
    options: [
      { id: "a", label: "['A'] lalu ['A', 'B']", isCode: true },
      { id: "b", label: "['A'] lalu ['B']", isCode: true },
      { id: "c", label: "['A', 'B'] lalu ['A', 'B']", isCode: true },
      { id: "d", label: "TypeError", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "Di Python, objek default `daftar=[]` dibuat SEKALI saat `def` dieksekusi, bukan di-reset setiap panggilan. Jadi panggilan pertama menambahkan `'A'` -> `['A']`, dan panggilan kedua memakai list yang SAMA lalu menambahkan `'B'` -> `['A', 'B']`.",
      uasTrap: "Ini salah satu soal paling terkenal di UAS Python! Solusi aman di dunia nyata: pakai `daftar=None`.",
    },
  },
  {
    id: "cur-fn-2",
    topic: "functions",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #26",
    prompt: "Apa yang tercetak saat menjalankan kode fungsi berikut?",
    code: `def max_val(a, b):
    if a > b:
        return a

print(max_val(5, 10))`,
    placeholder: "Ketik output persis...",
    expectedOutputs: ["None"],
    hint: "Kondisi 5 > 10 bernilai False, dan tidak ada baris `return` lain di fungsi tersebut.",
    explanation: {
      summary:
        "Karena `5 > 10` adalah False, fungsi selesai tanpa menyentuh pernyataan `return`. Setiap fungsi Python yang berakhir tanpa `return` secara otomatis mengembalikan `None`.",
      uasTrap: "Bukan error dan bukan kosong — `print(None)` mencetak tulisan `None`!",
    },
  },
  {
    id: "cur-fn-3",
    topic: "functions",
    type: "predict-output",
    difficulty: "easy",
    uasTag: "Adaptasi UAS #39",
    prompt: "Berapakah angka yang dicetak oleh program berikut?",
    code: `x = 5
def change_x():
    x = 10

change_x()
print(x)`,
    placeholder: "Ketik angka...",
    expectedOutputs: ["5"],
    explanation: {
      summary:
        "Di dalam `change_x()`, `x = 10` membuat variabel LOKAL baru yang hanya hidup di dalam fungsi. Variabel global `x` di luar tetap bernilai `5`.",
      keyTakeaway: "Untuk mengubah variabel global di dalam fungsi, harus menuliskan `global x` terlebih dahulu.",
    },
  },
  {
    id: "cur-fn-4",
    topic: "functions",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #7",
    prompt:
      "Telusuri fungsi rekursif dalam pseudocode berikut. Berapakah hasil dari `Fun(3, 2)`?",
    codeLanguage: "pseudocode",
    code: `FUNCTION Fun(x, y):
    IF x == 0:
        RETURN y
    ELSE:
        RETURN Fun(x - 1, x + y)`,
    placeholder: "Ketik angka hasil Fun(3, 2)...",
    expectedOutputs: ["8"],
    explanation: {
      summary:
        "Setiap langkah rekursi mengurangi `x` sebanyak 1 dan menambahkan `x` saat ini ke `y` hingga mencapai base case `x == 0`.",
      traceTable: {
        headers: ["Call", "x", "y", "Next Call / Return"],
        rows: [
          ["1", "3", "2", "Fun(2, 3 + 2) = Fun(2, 5)"],
          ["2", "2", "5", "Fun(1, 2 + 5) = Fun(1, 7)"],
          ["3", "1", "7", "Fun(0, 1 + 7) = Fun(0, 8)"],
          ["4 (Base)", "0", "8", "RETURN 8"],
        ],
      },
    },
  },
  {
    id: "cur-fn-5",
    topic: "functions",
    type: "mcq",
    difficulty: "easy",
    uasTag: "Adaptasi UAS #29",
    prompt: "Untuk apa parameter `*args` digunakan dalam definisi fungsi Python?",
    options: [
      { id: "a", label: "Menerima jumlah argumen posisional tak terbatas sebagai tuple" },
      { id: "b", label: "Menerima argumen keyword (key=value) sebagai dictionary" },
      { id: "c", label: "Mengalikan seluruh parameter fungsi secara otomatis" },
      { id: "d", label: "Menjadikan semua parameter bersifat wajib diisi" },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "`*args` mengumpulkan seluruh argumen posisional tambahan ke dalam sebuah `tuple`. Sedangkan `**kwargs` (bintang dua) dipakai untuk argumen keyword sebagai `dict`.",
    },
  },

  // =========================================================
  // 8. OOP PYTHON
  // =========================================================
  {
    id: "cur-oop-1",
    topic: "oop",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #28",
    prompt: "Berapakah angka yang tercetak dari kode Class Attribute berikut?",
    code: `class A:
    angka = 0
    def __init__(self):
        A.angka += 1

x = A()
y = A()
z = A()
print(x.angka)`,
    placeholder: "Ketik angka...",
    expectedOutputs: ["3"],
    explanation: {
      summary:
        "`angka` adalah Class Attribute yang dibagi bersama oleh seluruh instance `A`. Setiap kali `A()` dibuat (3 kali: x, y, z), `A.angka` bertambah 1 sehingga menjadi `3`. Saat `x.angka` diakses, ia membaca `A.angka` yaitu `3`.",
      uasTrap: "Karena x tidak punya instance attribute bernama `angka`, Python otomatis membaca Class Attribute `A.angka`!",
    },
  },
  {
    id: "cur-oop-2",
    topic: "oop",
    type: "predict-output",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #36",
    prompt: "Perhatikan object aliasing berikut. Berapakah output `print(k1.isi)`?",
    code: `class Kotak:
    def __init__(self, isi):
        self.isi = isi

k1 = Kotak(10)
k2 = k1
k2.isi = 20
print(k1.isi)`,
    placeholder: "Ketik angka...",
    expectedOutputs: ["20"],
    explanation: {
      summary:
        "Baris `k2 = k1` tidak membuat objek `Kotak` baru, melainkan menyalin referensi ke objek yang sama di memori. Jadi mengubah `k2.isi = 20` otomatis mengubah `k1.isi` menjadi `20`.",
    },
  },
  {
    id: "cur-oop-3",
    topic: "oop",
    type: "spot-bug",
    difficulty: "tricky",
    uasTag: "Adaptasi UAS #31",
    prompt:
      "Klik baris kode yang SALAH (akan memunculkan TypeError) dalam pemanggilan method class berikut:",
    codeLines: [
      "class Hitung:",
      "    def tambah(self, x, y):",
      "        return x + y",
      "obj = Hitung()",
      "a = obj.tambah(5, 3)",
      "b = Hitung.tambah(obj, 5, 3)",
      "c = Hitung.tambah(5, 3)",
    ],
    bugLineIndex: 6,
    fixSummary: "Harus menyertakan instance sebagai `self`: `Hitung.tambah(obj, 5, 3)` atau `obj.tambah(5, 3)`.",
    explanation: {
      summary:
        "Memanggil lewat objek (`obj.tambah(5, 3)`) otomatis mengirim `obj` sebagai `self`. Memanggil lewat nama class (`Hitung.tambah(obj, 5, 3)`) juga valid karena `obj` dikirim manual. Baris 7 (`Hitung.tambah(5, 3)`) error karena kekurangan 1 argumen (`y`)!",
      uasTrap: "Banyak mahasiswa mengira baris 6 (`Hitung.tambah(obj, 5, 3)`) yang salah, padahal itu 100% VALID di Python!",
    },
  },
  {
    id: "cur-oop-4",
    topic: "oop",
    type: "mcq",
    difficulty: "medium",
    uasTag: "Adaptasi UAS #12 (Paket 2)",
    prompt:
      "Apa output 3 baris terakhir dari kode Class vs Instance Attribute berikut?",
    code: `class Smartphone:
    os = "Android"

s1 = Smartphone()
s2 = Smartphone()
Smartphone.os = "iOS"
s1.os = "HarmonyOS"
print(s1.os, s2.os, Smartphone.os)`,
    options: [
      { id: "a", label: "HarmonyOS iOS iOS", isCode: true },
      { id: "b", label: "HarmonyOS HarmonyOS HarmonyOS", isCode: true },
      { id: "c", label: "HarmonyOS Android iOS", isCode: true },
      { id: "d", label: "iOS iOS iOS", isCode: true },
    ],
    correctOptionId: "a",
    explanation: {
      summary:
        "`Smartphone.os = 'iOS'` mengubah class attribute untuk semua objek yang belum punya instance attribute `os` (jadi `s2.os` ikut jadi `'iOS'`). Lalu `s1.os = 'HarmonyOS'` membuat instance attribute khusus di `s1` saja, tanpa mengubah `s2` atau `Smartphone`.",
    },
  },
  {
    id: "cur-oop-5",
    topic: "oop",
    type: "code-editor",
    difficulty: "medium",
    uasTag: "Latihan Editor • Pola UAS #21 & #28",
    prompt:
      "Lengkapi class `Person` dengan constructor `__init__` yang menyimpan `self.name`, lalu cetak `p.name` agar menghasilkan output `Nadia`!",
    starterCode: `class Person:
    # Lengkapi constructor __init__ di bawah ini:
    def ___(self, name):
        ___ = name

p = Person("Nadia")
print(p.name)
`,
    solutionCode: `class Person:
    def __init__(self, name):
        self.name = name

p = Person("Nadia")
print(p.name)`,
    expectedStdout: "Nadia",
    fallbackPatterns: ["def\\s+__init__\\s*\\(\\s*self\\s*,\\s*name\\s*\\)", "self\\.name\\s*=\\s*name"],
    hint: "Nama constructor Python memakai dua garis bawah di kiri & kanan: `__init__`, dan simpan atributnya di `self.name`.",
    explanation: {
      summary:
        "Constructor di Python selalu bernama `__init__(self, ...)` (dunder init) dan menyimpan atribut instance melalui `self.name = name`.",
    },
  },
];
