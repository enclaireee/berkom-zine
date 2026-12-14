import { LearningModule, TopicId } from "@/types/quiz";
import { PART1_MODULES } from "./modules/part1";
import { PART2_MODULES } from "./modules/part2";
import { PART3_MODULES } from "./modules/part3";
import { PART4_MODULES } from "./modules/part4";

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
  ...PART1_MODULES,
  ...PART2_MODULES,
  ...PART3_MODULES,
  ...PART4_MODULES,
];
