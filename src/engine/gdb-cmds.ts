/* I comandi che completano i compiti di GDB, letti dai suggerimenti: 'next, poi print totale' -> next, print totale; il
   testo tra parentesi non conta. Un suggerimento che dice «di nuovo…» non si legge alla lettera: il compito ha i suoi
   comandi. Li usano i test (gdb.test.ts) e la prova nel browser (scripts/prova-missioni.ts). Niente import: lo legge
   anche Node da solo. */
export const cmdsOf = (hint: string): string[] => /di nuovo/.test(hint) ? ['continue', 'continue', 'continue', 'print i']
  : hint.replace(/\s{2,}\(.*\)$/, '').split(/, (?:poi )?/).map(c => c.trim());
