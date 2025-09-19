import prompts from "prompts";
import { config } from "./config";
import type { Tango } from "./dictionary/type";
import { dictionary } from "./dictionary";

// Title game
function showTitle() {
  console.clear();
  console.log("=========================================");
  console.log("   日本語単語学習ゲーム");
  console.log("   (Nihongo Tango Gakushū Gēmu)");
  console.log("=========================================\n");
}

// Fungsi untuk shuffle array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i]!;
    shuffled[i] = shuffled[j]!;
    shuffled[j] = temp;
  }
  return shuffled;
}

async function askQuestions(
  shuffledWords: Tango[],
  mode: { value: string }
): Promise<number> {
  let score = 0;
  const totalQuestions = Math.min(config.totalQuestion, shuffledWords.length);

  for (let i = 0; i < totalQuestions; i++) {
    const word = shuffledWords[i];
    if (!word) continue;
    const currentQuestion = i + 1;

    let question: string = "";
    let correctAnswer: string[] = [];

    if (mode.value === "id2jp") {
      question = word.indoneshia.join(", ");
      correctAnswer = word.nihon;
    } else {
      question = (word.kana && word.kana.length > 0 ? word.kana : word.nihon).join(", ");
      correctAnswer = word.indoneshia;
    }

    const answer = await prompts({
      type: "text",
      name: "value",
      message: `[${currentQuestion}/${totalQuestions}] Apa arti dari "${question}"? (ketik 'exit' untuk keluar)`,
    });

    if (!answer.value || answer.value.trim().toLowerCase() === "exit") {
      console.log(`Game dihentikan. Skor akhir: ${score}/${currentQuestion - 1}`);
      process.exit(0);
    }

    if (correctAnswer.some(correct => answer.value.trim().toLowerCase() === correct.toLowerCase())) {
      score++;
      console.log("✅ Benar!");
    } else {
      console.log(`❌ Salah! Jawaban yang benar adalah: ${correctAnswer.join(", ")}`);
    }

    console.log(`Skor saat ini: ${score}/${currentQuestion}\n`);
  }

  return score;
}

function showResult(score: number, totalQuestions: number) {
  const percentage = (score / totalQuestions) * 100;
  const passingPercentage = config.passingScore;

  console.log("🎉 Selamat! Anda telah menyelesaikan semua pertanyaan!");
  console.log(`Skor akhir: ${score}/${totalQuestions}`);
  console.log(`Persentase: ${percentage.toFixed(1)}%`);
  console.log(`Batas kelulusan: ${passingPercentage}%\n`);

  if (score === totalQuestions) {
    console.log("Perfect! 🌟");
  } else if (percentage >= passingPercentage) {
    console.log("Bagus sekali! Anda telah lulus! 👏");
  } else {
    console.log("Belum lulus. Terus berlatih! 💪");
  }
}

async function main() {
  showTitle();

  const availableChapters = dictionary.map(d => ({
    title: `${d.chapter} - ${d.book}`,
    value: d.chapter
  }));

  const chapter = await prompts({
    type: "select",
    name: "value",
    message: "Pilih bab yang ingin dipelajari:",
    choices: availableChapters,
  });

  if (!chapter.value) {
    console.log("Keluar dari game.");
    process.exit(0);
  }

  const mode = await prompts({
    type: "select",
    name: "value",
    message: "Pilih mode game:",
    choices: [
      { title: "Indonesia -> Nihon", value: "id2jp" },
      { title: "Nihon -> Indonesia", value: "jp2id" },
    ],
  });

  if (!mode.value) {
    console.log("Keluar dari game.");
    process.exit(0);
  }

  const chapterData = dictionary.find(d => d.chapter === chapter.value);
  if (!chapterData || chapterData.tango.length === 0) {
    console.log("Tidak ada kata dalam bab yang dipilih.");
    process.exit(0);
  }

  const shuffledWords = shuffleArray(chapterData.tango);
  const actualQuestions = Math.min(config.totalQuestion, shuffledWords.length);

  console.log(`\nMemulai game dengan bab: ${chapter.value}`);
  console.log(`Total pertanyaan: ${actualQuestions}`);
  console.log(`Batas kelulusan: ${config.passingScore}%\n`);

  const score = await askQuestions(shuffledWords, mode);

  showResult(score, actualQuestions);

  process.exit(0);
}

main();