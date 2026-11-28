/* I compiti di GDB, scritti nella v1.0 come funzioni check(ev, S), qui come condizioni di dati (GdbCond in
   src/model/schema.ts). Le funzioni non si possono convertire da sole: la traduzione è a mano, una per compito,
   e src/engine/gdb.test.ts prova che ogni condizione scatta al momento giusto. Chiave: '<progetto>/<missione>'. */
type When = Record<string, unknown>;

export const GDB_TASKS: Record<string, When[]> = {
  'c-moduli/m4': [
    { cmd: 'break', bp: 3 },
    { cmd: 'run', running: true },
    { cmd: 'print', name: 'totale' },
    { cmd: 'print', name: 'totale', val: 0 },
    { cmd: 'break', bp: 5 },
    { cmd: 'print', ln: 5, vars: { i: 3 } },
    { cmd: 'quit', ended: true },
  ],
  'c-moduli/m5': [
    { cmd: 'run', ended: true },
    { cmd: 'break', bpFile: 'giri.c' },
    { cmd: 'run', file: 'giri.c' },
    { cmd: 'print', name: 'totale', file: 'giri.c', vars: { secondi: 40 } },
    { cmd: 'print', name: 'totale', file: 'giri.c', vars: { secondi: 35 } },
    { cmd: 'print', name: 'totale', file: 'giri.c', ln: 6, vars: { secondi: 35 } },
    { cmd: 'quit' },
  ],
};
