export enum Chapter {
  "Dai 1",
  "Dai 2",
  "Dai 3",
  "Dai 4",
  "Dai 5",
  "Dai 6",
  "Dai 7",
  "Dai 8",
  "Dai 9",
  "Dai 10",
  "Dai 11",
  "Dai 12",
  "Dai 13",
  "Dai 14",
  "Dai 15",
  "Dai 16",
  "Dai 17",
  "Dai 18",
  "Dai 19",
  "Dai 20",
  "Dai 21",
  "Dai 22",
  "Dai 23",
  "Dai 24",
  "Dai 25",
}

export interface Dictionary {
  book: string;
  chapter: Chapter;
  tango: Tango[];
}

export interface Tango {
  kana: string[];
  nihon: string[];
  indoneshia: string[];
}