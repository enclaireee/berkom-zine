import { QuizQuestion, TopicId, QuestionType } from "@/types/quiz";
import { CURATED_QUESTIONS } from "@/data/curatedQuestions";

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let genCounter = 1;
function nextGenId(prefix: string): string {
  genCounter += 1;
  return `gen-${prefix}-${Date.now().toString(36)}-${genCounter}`;
}

/**
 * Procedural Endless Question Generators — every single one is patterned
 * directly on the real UAS Berkom exam questions and computes exact answers
 * and exact step-by-step trace tables dynamically!
 */

function genRangeAccumulator(): QuizQuestion {
  const start = randInt(1, 4);
  const step = pick([2, 3]);
  const stop = start + step * randInt(3, 5) + randInt(0, 1);
  const offset = randInt(1, 4);

  let total = 0;
  const rows: string[][] = [["Awal", "-", "0"]];
  for (let i = start; i < stop; i += step) {
    const nextTotal = total + offset - i;
    rows.push([
      String(i),
      `${total} + ${offset} - ${i}`,
      String(nextTotal),
    ]);
    total = nextTotal;
  }

  const useMcq = Math.random() < 0.5;
  const code = `total = 0
for i in range(${start}, ${stop}, ${step}):
    total = total + ${offset} - i
print(total)`;

  const explanation = {
    summary: `Loop \`range(${start}, ${stop}, ${step})\` berjalan mulai ${start}, melompat +${step}, dan berhenti sebelum ${stop}. Total akhir adalah ${total}.`,
    traceTable: {
      headers: ["Nilai i", "Perhitungan", "total baru"],
      rows,
    },
    uasTrap: `Batas stop (${stop}) pada range() bersifat eksklusif — tidak pernah ikut masuk ke loop!`,
  };

  if (useMcq) {
    const distractors = Array.from(
      new Set([total + step, total - offset, total + stop, total * -1])
    )
      .filter((n) => n !== total)
      .slice(0, 3);
    const rawOpts = shuffle([total, ...distractors]).map((val, idx) => ({
      id: String.fromCharCode(97 + idx),
      label: String(val),
      isCode: true,
    }));
    const correctId = rawOpts.find((o) => o.label === String(total))!.id;
    return {
      id: nextGenId("range"),
      topic: "loops",
      type: "mcq",
      difficulty: "medium",
      isGenerated: true,
      uasTag: "Endless Generator • Pola UAS #24",
      prompt: "Berapakah nilai `total` yang dicetak oleh potongan kode berikut?",
      code,
      options: rawOpts,
      correctOptionId: correctId,
      explanation,
    };
  }

  return {
    id: nextGenId("range"),
    topic: "loops",
    type: "predict-output",
    difficulty: "medium",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #24",
    prompt: "Telusuri `for` loop dengan `range()` berikut. Berapa nilai `total` yang dicetak?",
    code,
    placeholder: "Ketik angka (boleh negatif)...",
    expectedOutputs: [String(total)],
    explanation,
  };
}

function genNegativeSlicing(): QuizQuestion {
  const base = randInt(1, 4) * 5;
  const stepVal = pick([5, 10]);
  const arr = Array.from({ length: 6 }, (_, i) => base + i * stepVal);
  const start = pick([4, 5]);
  const stop = pick([0, 1]);
  const step = pick([-1, -2]);

  const result: number[] = [];
  for (let i = start; i > stop; i += step) {
    result.push(arr[i]);
  }
  const formatted = `[${result.join(", ")}]`;
  const compact = `[${result.join(",")}]`;

  return {
    id: nextGenId("slice"),
    topic: "lists",
    type: "predict-output",
    difficulty: "medium",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #37",
    prompt: "Apa output dari list slicing dengan step negatif berikut?",
    code: `data = [${arr.join(", ")}]
print(data[${start}:${stop}:${step}])`,
    placeholder: "Contoh: [50, 40, 30]",
    expectedOutputs: [formatted, compact],
    hint: `Mulai dari indeks ${start} (${arr[start]}), melompat ${step} per langkah, berhenti SEBELUM indeks ${stop}.`,
    explanation: {
      summary: `Slicing \`data[${start}:${stop}:${step}]\` mulai dari indeks ${start} (${arr[start]}), lalu berkurang ${Math.abs(step)} setiap langkah, dan berhenti sebelum indeks ${stop} (${arr[stop]} tidak ikut). Hasilnya \`${formatted}\`.`,
      uasTrap: "Ingat indeks Python mulai dari 0, dan batas `stop` tidak pernah diikutsertakan!",
    },
  };
}

function genNestedLoopCount(): QuizQuestion {
  const limit = randInt(4, 6);
  const symbol = pick(["A", "*", "#", "OK"]);
  let count = 0;
  const rows: string[][] = [];
  for (let i = 1; i < limit; i++) {
    count += i;
    rows.push([String(i), `range(${i}) → ${i} kali`, String(count)]);
  }

  return {
    id: nextGenId("nested"),
    topic: "loops",
    type: "predict-output",
    difficulty: "easy",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #40",
    prompt: `Berapa kali string \`"${symbol}"\` dicetak oleh nested loop berikut?`,
    code: `for i in range(1, ${limit}):
    for j in range(i):
        print("${symbol}")`,
    placeholder: "Ketik jumlah cetakan (angka)...",
    expectedOutputs: [String(count)],
    explanation: {
      summary: `Outer loop berjalan untuk i = 1 sampai ${limit - 1}. Pada tiap nilai i, inner loop \`range(i)\` mencetak sebanyak i kali. Total = ${Array.from({ length: limit - 1 }, (_, k) => k + 1).join(" + ")} = ${count}.`,
      traceTable: {
        headers: ["i", "Inner loop", "Akumulasi cetak"],
        rows,
      },
    },
  };
}

function genDefaultParamFunc(): QuizQuestion {
  const a = randInt(2, 6);
  const b = randInt(2, 5);
  const c = randInt(3, 10);
  const ans = (a + b) * c;

  return {
    id: nextGenId("defparam"),
    topic: "functions",
    type: "predict-output",
    difficulty: "easy",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #30",
    prompt: "Berapakah angka yang dicetak oleh pemanggilan fungsi dengan default parameter berikut?",
    code: `def operasi(a, b, c=${c}):
    return (a + b) * c

print(operasi(${a}, ${b}))`,
    placeholder: "Ketik angka...",
    expectedOutputs: [String(ans)],
    explanation: {
      summary: `Karena argumen ketiga tidak dikirim saat memanggil \`operasi(${a}, ${b})\`, parameter \`c\` otomatis memakai nilai default \`${c}\`. Hasil: (${a} + ${b}) * ${c} = ${ans}.`,
    },
  };
}

function genDictUpdate(): QuizQuestion {
  const v1 = randInt(1, 5);
  const v2 = randInt(2, 6);
  const v2New = v2 + randInt(3, 7);
  const v3 = randInt(1, 9);

  const code = `d1 = {"a": ${v1}, "b": ${v2}}
d2 = {"b": ${v2New}, "c": ${v3}}
d1.update(d2)
print(d1["a"] + d1["b"] + d1["c"])`;
  const ans = v1 + v2New + v3;

  return {
    id: nextGenId("dictupd"),
    topic: "tuples-dicts",
    type: "predict-output",
    difficulty: "medium",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #39",
    prompt: "Setelah `d1.update(d2)` dijalankan, berapakah output dari penjumlahan nilai dictionary berikut?",
    code,
    placeholder: "Ketik angka total...",
    expectedOutputs: [String(ans)],
    explanation: {
      summary: `Method \`d1.update(d2)\` menimpa key \`"b"\` menjadi ${v2New} dan menambahkan key \`"c": ${v3}\`. Jadi \`d1\` menjadi \`{'a': ${v1}, 'b': ${v2New}, 'c': ${v3}}\`, dan jumlahnya ${v1} + ${v2New} + ${v3} = ${ans}.`,
      uasTrap: "Key yang sudah ada (`b`) selalu DITIMPA oleh nilai dari dictionary di dalam `.update(...)`!",
    },
  };
}

function genOopCounter(): QuizQuestion {
  const step = pick([1, 2, 3]);
  const instances = randInt(3, 5);
  const total = step * instances;
  const varNames = ["a", "b", "c", "d", "e"].slice(0, instances);
  const initLines = varNames.map((v) => `${v} = Counter()`).join("\n");

  return {
    id: nextGenId("oopcnt"),
    topic: "oop",
    type: "predict-output",
    difficulty: "medium",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #28",
    prompt: "Berapakah angka yang dicetak oleh `print(a.total)` berikut?",
    code: `class Counter:
    total = 0
    def __init__(self):
        Counter.total += ${step}

${initLines}
print(a.total)`,
    placeholder: "Ketik angka...",
    expectedOutputs: [String(total)],
    explanation: {
      summary: `\`Counter.total\` adalah Class Attribute yang dibagi bersama. Karena ada ${instances} objek yang dibuat dan tiap \`__init__\` menambah ${step}, maka \`Counter.total\` menjadi ${instances} × ${step} = ${total}.`,
    },
  };
}

function genForIfElseLoop(): QuizQuestion {
  const n = randInt(4, 7);
  const sub = randInt(1, 3);
  let total = 0;
  const rows: string[][] = [];
  for (let i = 0; i < n; i++) {
    const isEven = i % 2 === 0;
    total = isEven ? total + i : total - sub;
    rows.push([
      String(i),
      isEven ? "Genap (+i)" : `Ganjil (-${sub})`,
      String(total),
    ]);
  }

  return {
    id: nextGenId("forif"),
    topic: "loops",
    type: "predict-output",
    difficulty: "medium",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #35",
    prompt: "Telusuri `for` loop dengan `if/else` berikut. Berapakah output `total`?",
    code: `total = 0
for i in range(${n}):
    if i % 2 == 0:
        total += i
    else:
        total -= ${sub}
print(total)`,
    placeholder: "Ketik angka...",
    expectedOutputs: [String(total)],
    explanation: {
      summary: `\`range(${n})\` menghasilkan 0 sampai ${n - 1}. Angka genap ditambahkan ke \`total\`, sedangkan saat ganjil dikurangi ${sub}. Hasil akhir: ${total}.`,
      traceTable: {
        headers: ["i", "Cabang", "total"],
        rows,
      },
    },
  };
}

function genInPlaceSwap(): QuizQuestion {
  const a0 = randInt(5, 18);
  const b0 = randInt(20, 40);
  return {
    id: nextGenId("swap"),
    topic: "basics-io",
    type: "predict-output",
    difficulty: "easy",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #17",
    prompt: "Apa output dari operasi aritmatika variabel berikut? (Format: `a b`)",
    code: `a = ${a0}
b = ${b0}
a = a + b
b = a - b
a = a - b
print(a, b)`,
    placeholder: "Contoh: 20 10",
    expectedOutputs: [`${b0} ${a0}`],
    explanation: {
      summary: `Ini pola klasik in-place swap tanpa variabel sementara! Nilai \`a\` dan \`b\` bertukar menjadi \`${b0} ${a0}\`.`,
      traceTable: {
        headers: ["Baris", "a", "b"],
        rows: [
          ["Awal", String(a0), String(b0)],
          ["a = a + b", String(a0 + b0), String(b0)],
          ["b = a - b", String(a0 + b0), String(a0)],
          ["a = a - b", String(b0), String(a0)],
        ],
      },
    },
  };
}

function genTernaryChain(): QuizQuestion {
  const score = randInt(55, 95);
  const t1 = 85;
  const t2 = 70;
  const ans = score > t1 ? "A" : score > t2 ? "B" : "C";

  return {
    id: nextGenId("tern"),
    topic: "conditionals",
    type: "predict-output",
    difficulty: "easy",
    isGenerated: true,
    uasTag: "Endless Generator • Pola UAS #14",
    prompt: "Apa huruf yang dicetak oleh chained ternary expression berikut?",
    code: `nilai = ${score}
hasil = "A" if nilai > ${t1} else "B" if nilai > ${t2} else "C"
print(hasil)`,
    placeholder: "Ketik A, B, atau C...",
    expectedOutputs: [ans],
    explanation: {
      summary: `Dengan \`nilai = ${score}\`: cek \`${score} > ${t1}\` (${score > t1 ? "True → A" : `False, lanjut cek ${score} > ${t2} → ${score > t2 ? "True → B" : "False → C"}`}).`,
    },
  };
}

function genCodeEditorSumEven(): QuizQuestion {
  const nums = [randInt(2, 6), randInt(3, 9), randInt(4, 8), randInt(1, 7), randInt(2, 10)];
  const expected = nums.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0);

  return {
    id: nextGenId("code-even"),
    topic: "loops",
    type: "code-editor",
    difficulty: "medium",
    isGenerated: true,
    uasTag: "Endless Coding Lab • Pola UAS #7 & #25",
    prompt: `Lengkapi kode Python di editor untuk menjumlahkan HANYA angka **genap** dari list \`nums\` lalu mencetak hasilnya (\`${expected}\`).`,
    starterCode: `nums = [${nums.join(", ")}]
total = 0

for n in nums:
    # Lengkapi kondisi agar hanya angka genap yang ditambahkan:
    if ___:
        total += n

print(total)
`,
    solutionCode: `nums = [${nums.join(", ")}]
total = 0
for n in nums:
    if n % 2 == 0:
        total += n
print(total)`,
    expectedStdout: String(expected),
    fallbackPatterns: ["n\\s*%\\s*2\\s*==\\s*0"],
    hint: "Gunakan operator modulo `%`: sebuah bilangan genap memenuhi `n % 2 == 0`.",
    explanation: {
      summary: `Angka genap pada \`[${nums.join(", ")}]\` adalah \`[${nums.filter((n) => n % 2 === 0).join(", ")}]\`, sehingga jumlahnya \`${expected}\`.`,
    },
  };
}

const GENERATORS_BY_TOPIC: Partial<Record<TopicId, (() => QuizQuestion)[]>> = {
  "basics-io": [genInPlaceSwap],
  conditionals: [genTernaryChain],
  loops: [genRangeAccumulator, genNestedLoopCount, genForIfElseLoop, genCodeEditorSumEven],
  lists: [genNegativeSlicing],
  "tuples-dicts": [genDictUpdate],
  functions: [genDefaultParamFunc],
  oop: [genOopCounter],
};

const ALL_GENERATORS: (() => QuizQuestion)[] = [
  genRangeAccumulator,
  genNegativeSlicing,
  genNestedLoopCount,
  genDefaultParamFunc,
  genDictUpdate,
  genOopCounter,
  genForIfElseLoop,
  genInPlaceSwap,
  genTernaryChain,
  genCodeEditorSumEven,
];

export interface QuestionFilter {
  topic: TopicId | "all";
  type: QuestionType | "all";
}

/**
 * Hybrid Endless Question Picker:
 * - Serves unseen curated UAS questions first, mixed organically with fresh procedural questions.
 * - Once curated pool for the filter is exhausted, seamlessly generates endless fresh questions
 *   or reshuffles curated ones (for topics like flowchart that rely on visual diagrams).
 */
export function getNextEndlessQuestion(
  seenIds: Set<string>,
  filter: QuestionFilter,
  stepIndex: number
): QuizQuestion {
  const matchingCurated = CURATED_QUESTIONS.filter((q) => {
    const topicOk = filter.topic === "all" || q.topic === filter.topic;
    const typeOk = filter.type === "all" || q.type === filter.type;
    return topicOk && typeOk;
  });

  const unseenCurated = matchingCurated.filter((q) => !seenIds.has(q.id));

  // Decide whether to generate a procedural question on this turn
  const topicGenerators =
    filter.topic === "all"
      ? ALL_GENERATORS
      : GENERATORS_BY_TOPIC[filter.topic] || [];

  const shouldTryGenerate =
    topicGenerators.length > 0 &&
    (unseenCurated.length === 0 || (stepIndex > 0 && stepIndex % 3 === 2));

  if (shouldTryGenerate) {
    // Try up to 8 times to match requested QuestionType filter
    for (let attempt = 0; attempt < 8; attempt++) {
      const candidate = pick(topicGenerators)();
      if (filter.type === "all" || candidate.type === filter.type) {
        return candidate;
      }
    }
  }

  if (unseenCurated.length > 0) {
    return pick(unseenCurated);
  }

  // Fallback: cycle through matching curated questions with a fresh instance id
  if (matchingCurated.length > 0) {
    const recycled = pick(matchingCurated);
    return {
      ...recycled,
      id: `${recycled.id}-r${stepIndex}`,
    };
  }

  // Ultimate fallback if a rare topic+type combo has 0 exact matches
  return pick(ALL_GENERATORS)();
}
