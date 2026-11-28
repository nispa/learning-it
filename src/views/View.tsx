/* Una vista (src/model/schema.ts, View): un disegno fatto di dati. Ogni tipo ha il suo componente, che scrive lo
   stesso markup della v1.0, così il CSS di legacy/css/app.css e i controlli (data-p, .part) non cambiano. */
import type { View as ViewData } from '../model/schema';
import { Code } from './Code';
import { Linker, Objs } from './Linker';
import { MemBoxes, MemZones } from './Mem';
import { RegBoxes, RegParts } from './Regs';
import { Cards, Groups, Layers, Pixels, Table, Zcol } from './Tables';

export function View({ view }: { view: ViewData }) {
  switch (view.kind) {
    case 'memBoxes': return <MemBoxes view={view} />;
    case 'memZones': return <MemZones view={view} />;
    case 'regBoxes': return <RegBoxes view={view} />;
    case 'regParts': return <RegParts view={view} />;
    case 'code': return <Code view={view} />;
    case 'cards': return <Cards view={view} />;
    case 'table': return <Table view={view} />;
    case 'groups': return <Groups view={view} />;
    case 'layers': return <Layers view={view} />;
    case 'pixels': return <Pixels view={view} />;
    case 'zcol': return <Zcol view={view} />;
    case 'objs': return <Objs view={view} />;
    case 'linker': return <Linker view={view} />;
    case 'note': return <p className={view.cls} style={view.m ? { margin: view.m } : undefined} dangerouslySetInnerHTML={{ __html: view.html }} />;
    case 'stack': return <>{view.views.map((v, i) => <View key={i} view={v} />)}</>;
    case 'cols': return <div className="fortwo">{view.cols.map((c, i) => <div key={i}><p className="zt">{c.t}</p><View view={c.view} /></div>)}</div>;
  }
}
