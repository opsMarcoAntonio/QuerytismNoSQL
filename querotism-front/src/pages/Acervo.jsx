import { useState, useEffect } from 'react';

export default function Acervo() {
  const [transgressoes, setTransgressoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/transgressoes')
      .then(res => res.json())
      .then(data => {
        setTransgressoes(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao buscar acervo:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    const confirmacao = window.confirm("Tem certeza que deseja apagar esta transgressão do acervo?");
    if (!confirmacao) return;

    try {
      const response = await fetch(`http://localhost:3000/api/transgressoes/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setTransgressoes(transgressoes.filter(item => item._id !== id));
      } else {
        alert("Erro ao tentar deletar o registro.");
      }
    } catch (error) {
      console.error("Erro na requisição de exclusão:", error);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-paper text-ink p-8 flex justify-center items-center">Carregando acervo...</div>;
  }

  return (
    <div className="min-h-screen bg-paper text-ink p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 border-b-2 border-blood pb-2">
          Acervo de Transgressões
        </h1>

        {transgressoes.length === 0 ? (
          <p className="text-lg opacity-75">Nenhuma transgressão catalogada ainda.</p>
        ) : (
          <div className="space-y-8">
            {transgressoes.map((item) => (
              <article key={item._id} className="p-6 border border-ink/30 rounded-lg shadow-sm relative group hover:border-blood transition-colors">

                <button
                  onClick={() => handleDelete(item._id)}
                  className="absolute top-6 right-6 px-3 py-1 bg-transparent text-blood border border-blood rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blood hover:text-paper"
                  title="Deletar transgressão"
                >
                  Excluir
                </button>

                <header className="mb-4 pr-24">
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-bold text-blood">{item.nome_manifestacao}</h2>
                    {item.formato && (
                      <span className="text-xs font-semibold uppercase tracking-wider border border-blood/50 text-blood px-2 py-0.5 rounded">
                        {item.formato}
                      </span>
                    )}
                  </div>
                  <p className="text-sm italic opacity-80">
                    {item.cultura?.nome_grupo}
                    {item.cultura?.regiao_geografica ? ` · ${item.cultura.regiao_geografica}` : ''}
                    {item.periodo_historico ? ` · ${item.periodo_historico}` : ''}
                  </p>
                </header>

                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-1">A Transgressão</h3>
                  <p className="leading-relaxed">{item.descricao}</p>
                </div>

                {item.tabus_relacionados?.length > 0 && (
                  <div className="mb-4 flex flex-col gap-2">
                    <h3 className="font-semibold text-sm uppercase tracking-wider">Tabus Violados</h3>
                    {item.tabus_relacionados.map((tabu, i) => (
                      <div key={i} className="p-3 bg-ink/5 border-l-4 border-blood rounded">
                        <p className="font-bold text-sm">{tabu.titulo}</p>
                        <p className="text-sm opacity-90">{tabu.descricao}</p>
                      </div>
                    ))}
                  </div>
                )}

                {item.referencias?.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-ink/20">
                    <h3 className="text-sm font-semibold mb-2">Referências Bibliográficas:</h3>
                    <ul className="list-disc list-inside text-sm opacity-80 space-y-1">
                      {item.referencias.map((ref, index) => (
                        <li key={index}>
                          {ref.obra}
                          {ref.autor ? ` — ${ref.autor}` : ''}
                          {ref.ano_publicacao ? ` (${ref.ano_publicacao})` : ''}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
