import { useState, useEffect } from 'react';

export default function Home() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:3000/api/tabus').then(r => r.json()),
      fetch('http://localhost:3000/api/transgressoes').then(r => r.json()),
    ]).then(([tabus, transgressoes]) => {
      const porCategoria = tabus.reduce((acc, tabu) => {
        const cat = tabu.categoria || 'Sem categoria';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push({
          ...tabu,
          transgressoes: transgressoes.filter(t =>
            t.tabus_relacionados?.some(rel => String(rel._id) === String(tabu._id))
          ),
        });
        return acc;
      }, {});

      setCategorias(Object.entries(porCategoria).sort(([a], [b]) => a.localeCompare(b)));
      setLoading(false);
    }).catch(err => {
      console.error("Erro ao carregar catálogo:", err);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <p className="text-stone-500 italic">Carregando catálogo...</p>;
  }

  if (categorias.length === 0) {
    return <p className="text-stone-500 italic">Nenhum tabu catalogado ainda.</p>;
  }

  return (
    <div className="space-y-12">
      {categorias.map(([categoria, tabus]) => (
        <section key={categoria}>

          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-blood/40" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-blood px-2 whitespace-nowrap">
              {categoria} &middot; {tabus.length} {tabus.length === 1 ? 'tabu' : 'tabus'}
            </h3>
            <div className="h-px flex-1 bg-blood/40" />
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4">
            {tabus.map(tabu => (
              <div key={tabu._id} className="min-w-[240px] max-w-[240px] border border-ink/25 rounded flex flex-col">

                <div className="px-4 py-3 border-b border-ink/20 bg-ink/5">
                  <h4 className="font-serif font-bold text-ink leading-tight">{tabu.nome_interdicao}</h4>
                </div>

                <div className="p-3 flex flex-col gap-2 flex-1">
                  {tabu.transgressoes.length === 0 ? (
                    <p className="text-xs text-stone-400 italic px-1">Nenhuma transgressão registrada.</p>
                  ) : (
                    tabu.transgressoes.map(t => (
                      <div
                        key={t._id}
                        className="p-3 border border-blood/25 rounded bg-white hover:border-blood transition-colors cursor-default"
                      >
                        <p className="font-semibold text-sm text-blood leading-tight">{t.nome_manifestacao}</p>
                        <p className="text-xs text-stone-500 mt-1 italic">
                          {t.cultura?.nome_grupo}{t.periodo_historico ? ` · ${t.periodo_historico}` : ''}
                        </p>
                      </div>
                    ))
                  )}
                </div>

              </div>
            ))}
          </div>

        </section>
      ))}
    </div>
  );
}
