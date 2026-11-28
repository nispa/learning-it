/* I numeri grandi letti a parole, per capirne la grandezza: 4294967295 -> «circa 4 miliardi» (regola 6 di AGENTS.md).
   Portato da legacy/src/core/util.js (LI.circa, LI.num): stesso comportamento, stessi test. */
const SCALE: [bigint, string, string][] = [
  [10n ** 18n, 'un miliardo di miliardi', 'miliardi di miliardi'], [10n ** 15n, 'un milione di miliardi', 'milioni di miliardi'],
  [10n ** 12n, 'mille miliardi', 'mila miliardi'], [10n ** 9n, 'un miliardo', 'miliardi'], [10n ** 6n, 'un milione', 'milioni'], [10n ** 3n, 'mille', 'mila']];

/** La lettura a parole, vuota sotto mille. Accetta numeri e BigInt (oltre 2^53 servono i BigInt). */
export const circa = (n: number | bigint): string => {
  let v = BigInt(n); const neg = v < 0n; if (neg) v = -v;
  const s = SCALE.find(([u]) => v >= u); if (!s) return '';
  const q = (v * 10n / s[0] + 5n) / 10n; // arrotondato all'unità
  return `circa ${neg ? 'meno ' : ''}${q === 1n ? s[1] : `${q} ${s[2]}`}`;
};

/** Il numero con i punti delle migliaia e il segno meno vero; la lettura a parole a parte, per chi la vuole mostrare. */
export const num = (n: number | bigint): { text: string; circa: string } => {
  const v = BigInt(n), t = (v < 0n ? -v : v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return { text: `${v < 0n ? '−' : ''}${t}`, circa: circa(v) };
};
