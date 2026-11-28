/* La logica pura del programma da seguire (legacy/src/components/code-trace.js e trace-mission.js): la numerazione
   delle righe e il conto degli avvii seguiti. I componenti React la usano e restano sottili. */
export type CodeLine = string | { file: string };

/* Le righe di uno o più file: { file } diventa l'intestazione del file, e la numerazione riparte da 1, come nel file
   vero. line(l, i, n): l = la riga, i = la sua posizione nell'elenco (le intestazioni contano: è l'ln dei passi),
   n = il suo numero nel file. */
export function rows<T>(lines: CodeLine[], line: (l: string, i: number, n: number) => T, head: (file: string) => T): T[] {
  let n = 0;
  return lines.map((l, i) => typeof l === 'object' ? (n = 0, head(l.file)) : line(l, i, ++n));
}

// Gli avvii che mancano, scritti come «etichetta»: servono alla riga «mancano…» sotto il programma.
export const missingRuns = (labels: string[], ended: ReadonlySet<number>): string[] =>
  labels.flatMap((l, i) => ended.has(i) ? [] : [`«${l}»`]);

// L'etichetta di un avvio sul pulsante: con la ✓ quando l'hai seguito fino alla fine.
export const runLabel = (label: string, seen: boolean) => (seen ? '✓ ' : '') + label;
