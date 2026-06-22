export type SchoolSignal = {
  suburb: string;
  summary: string;
  score: number;
};

export async function getSchoolSignals(suburbs: string[]): Promise<SchoolSignal[]> {
  return suburbs.map((suburb, index) => ({
    suburb,
    summary: "Mock school signal for early MVP comparison.",
    score: Math.max(70, 88 - index * 4)
  }));
}
