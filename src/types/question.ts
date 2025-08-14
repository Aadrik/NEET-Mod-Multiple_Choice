export type Question = {
  text: string;
  options: string[];
  answer: string;
  neetMod: {
    volume: number;
    assignment: number;
  };
};
