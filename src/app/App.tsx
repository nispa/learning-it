/* Fase 0 della migrazione (docs/migrazione-react.md): una pagina che dice dove siamo e porta al sito attuale,
   copiato in legacy/ durante il build. Le fasi dopo sostituiscono questa pagina con il menu vero. */
import { num } from '../engine/num';

export function App() {
  const n = num(71);
  return (
    <main style={{ maxWidth: 980, margin: '0 auto', padding: '24px 16px' }}>
      <h1>Learning IT</h1>
      <p className="lead">La nuova versione, con React e TypeScript, è in costruzione. Intanto tutte le missioni sono nel sito attuale.</p>
      <div className="card" style={{ border: '2px solid var(--star)' }}>
        <p style={{ margin: 0 }}><a href="./legacy/index.html"><b>Vai al sito attuale</b></a>: {n.text} missioni, dal computer al C++.</p>
      </div>
    </main>
  );
}
