interface Config {
  totalQuestion: number;
  passingScore: number;
  chapters: number[];
}

export const config: Config = {
  totalQuestion: 30,
  passingScore: 80,
  chapters: [5],
}