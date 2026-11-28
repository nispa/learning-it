/* Lo schema dei dati di content/ (docs/migrazione-react.md). I tipi TypeScript nascono dallo schema, così i due non
   possono andare fuori passo. Gli id e lo storageKey non cambiano mai: sono le chiavi dei progressi salvati. */
import { z } from 'zod';

const Id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'un id ha solo lettere minuscole, cifre e trattini');
const Html = z.string();

export const MissionMeta = z.strictObject({
  id: Id, num: z.number().int().nonnegative(), nav: z.string().min(1), title: z.string().min(1), desc: Html,
  stars: z.array(z.string().min(1)).min(1, 'ogni missione ha almeno una stella'),
});

export const GlossaryEntry = z.strictObject({ word: z.string().min(1), html: Html, mission: Id });

export const Project = z.strictObject({
  id: Id, title: z.string().min(1), storageKey: z.string().min(1), desc: Html, home: Html, footer: Html,
  uses: z.array(Id),
  // Stelle passate da un altro progetto: si copiano dal vecchio storageKey (engine/progress.ts, migrate).
  importStars: z.strictObject({ from: z.string().min(1), ids: z.array(z.string().min(1)) }).optional(),
  missions: z.array(MissionMeta).min(1),
  glossary: z.array(GlossaryEntry),
});

// Un percorso del catalogo: l'id di un progetto pronto, oppure { title, desc } se è «In arrivo».
export const CatalogItem = z.union([Id, z.strictObject({ title: z.string().min(1), desc: z.string() })]);
export const Area = z.strictObject({ id: Id, num: z.number().int().positive(), title: z.string().min(1), desc: Html, items: z.array(CatalogItem) });
export const Catalog = z.strictObject({ areas: z.array(Area).min(1) });

export type MissionMeta = z.infer<typeof MissionMeta>;
export type GlossaryEntry = z.infer<typeof GlossaryEntry>;
export type Project = z.infer<typeof Project>;
export type CatalogItem = z.infer<typeof CatalogItem>;
export type Area = z.infer<typeof Area>;
export type Catalog = z.infer<typeof Catalog>;
