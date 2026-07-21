import { useState, useEffect } from 'react';

export default function Transgressoes() {
  const [tabus, setTabus] = useState([]);
  const [tabusSelecionados, setTabusSelecionados] = useState([]);
  const [referencias, setReferencias] = useState([{ obra: '', autor: '', ano_publicacao: '' }]);
  const [formData, setFormData] = useState({
    nome_manifestacao: '',
    descricao: '',
    formato: '',
    periodo_historico: '',
    cultura_nome_grupo: '',
    cultura_regiao_geografica: '',
  });

  useEffect(() => {
    fetch('http://localhost:3000/api/tabus')
      .then(res => res.json())
      .then(data => setTabus(data))
      .catch(err => console.error("Erro ao buscar tabus:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleTabu = (id) => {
    setTabusSelecionados(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleRefChange = (index, field, value) => {
    setReferencias(prev => prev.map((ref, i) => i === index ? { ...ref, [field]: value } : ref));
  };

  const addReferencia = () => {
    setReferencias(prev => [...prev, { obra: '', autor: '', ano_publicacao: '' }]);
  };

  const removeReferencia = (index) => {
    setReferencias(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nome_manifestacao: formData.nome_manifestacao,
      descricao: formData.descricao,
      formato: formData.formato,
      periodo_historico: formData.periodo_historico,
      cultura: {
        nome_grupo: formData.cultura_nome_grupo,
        regiao_geografica: formData.cultura_regiao_geografica,
      },
      referencias: referencias
        .filter(r => r.obra.trim())
        .map(r => ({ ...r, ano_publicacao: r.ano_publicacao ? parseInt(r.ano_publicacao) : null })),
      tabus_relacionados: tabusSelecionados,
    };

    try {
      const response = await fetch('http://localhost:3000/api/transgressoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert('Transgressão catalogada com sucesso!');
        setFormData({ nome_manifestacao: '', descricao: '', formato: '', periodo_historico: '', cultura_nome_grupo: '', cultura_regiao_geografica: '' });
        setTabusSelecionados([]);
        setReferencias([{ obra: '', autor: '', ano_publicacao: '' }]);
      } else {
        alert('Erro ao criar transgressão.');
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 border-b-2 border-blood pb-2">
          Catalogar Transgressão
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-lg font-semibold mb-2">Nome da Manifestação</label>
            <input
              type="text" name="nome_manifestacao" value={formData.nome_manifestacao}
              onChange={handleChange} required
              className="w-full p-2 bg-transparent border border-ink rounded focus:outline-none focus:border-blood"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">Descrição</label>
            <textarea
              name="descricao" value={formData.descricao}
              onChange={handleChange} required rows="4"
              className="w-full p-2 bg-transparent border border-ink rounded focus:outline-none focus:border-blood"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-semibold mb-2">Formato</label>
              <input
                type="text" name="formato" value={formData.formato}
                onChange={handleChange} required placeholder="Ex: Ritual, Narrativa, Prática..."
                className="w-full p-2 bg-transparent border border-ink rounded focus:outline-none focus:border-blood"
              />
            </div>
            <div>
              <label className="block text-lg font-semibold mb-2">Período Histórico</label>
              <input
                type="text" name="periodo_historico" value={formData.periodo_historico}
                onChange={handleChange} required placeholder="Ex: Séc. V a.C."
                className="w-full p-2 bg-transparent border border-ink rounded focus:outline-none focus:border-blood"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 border border-ink/50 rounded">
            <h3 className="col-span-2 text-lg font-semibold text-blood">Contexto Cultural</h3>
            <div>
              <label className="block text-sm mb-1">Grupo / Sociedade</label>
              <input
                type="text" name="cultura_nome_grupo" value={formData.cultura_nome_grupo}
                onChange={handleChange} required placeholder="Ex: Grécia Antiga"
                className="w-full p-2 bg-transparent border border-ink rounded focus:outline-none focus:border-blood"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Região Geográfica</label>
              <input
                type="text" name="cultura_regiao_geografica" value={formData.cultura_regiao_geografica}
                onChange={handleChange} required placeholder="Ex: Mediterrâneo"
                className="w-full p-2 bg-transparent border border-ink rounded focus:outline-none focus:border-blood"
              />
            </div>
          </div>

          <div className="p-4 border border-ink/50 rounded">
            <h3 className="text-lg font-semibold text-blood mb-3">Tabus Violados</h3>
            {tabus.length === 0 ? (
              <p className="text-sm opacity-60 italic">Nenhum tabu cadastrado ainda.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {tabus.map(tabu => (
                  <label key={tabu._id} className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={tabusSelecionados.includes(tabu._id)}
                      onChange={() => toggleTabu(tabu._id)}
                      className="mt-1 accent-blood"
                    />
                    <div>
                      <span className="font-medium group-hover:text-blood transition-colors">{tabu.nome_interdicao}</span>
                      <span className="ml-2 text-xs text-stone-500 uppercase tracking-wider">{tabu.categoria}</span>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 border border-ink/50 rounded">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-blood">Referências Bibliográficas</h3>
              <button
                type="button" onClick={addReferencia}
                className="text-sm px-3 py-1 border border-blood text-blood rounded hover:bg-blood hover:text-paper transition-colors"
              >
                + Adicionar
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {referencias.map((ref, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_80px_auto] gap-2 items-end">
                  <div>
                    <label className="block text-xs mb-1">Obra</label>
                    <input
                      type="text" value={ref.obra} placeholder="Título da obra"
                      onChange={e => handleRefChange(index, 'obra', e.target.value)}
                      className="w-full p-2 bg-transparent border border-ink rounded text-sm focus:outline-none focus:border-blood"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Autor</label>
                    <input
                      type="text" value={ref.autor} placeholder="Nome do autor"
                      onChange={e => handleRefChange(index, 'autor', e.target.value)}
                      className="w-full p-2 bg-transparent border border-ink rounded text-sm focus:outline-none focus:border-blood"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Ano</label>
                    <input
                      type="number" value={ref.ano_publicacao} placeholder="Ano"
                      onChange={e => handleRefChange(index, 'ano_publicacao', e.target.value)}
                      className="w-full p-2 bg-transparent border border-ink rounded text-sm focus:outline-none focus:border-blood"
                    />
                  </div>
                  {referencias.length > 1 && (
                    <button
                      type="button" onClick={() => removeReferencia(index)}
                      className="pb-2 text-blood opacity-60 hover:opacity-100 transition-opacity text-sm"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blood text-paper font-bold rounded hover:bg-ink transition-colors"
          >
            Registrar Transgressão
          </button>
        </form>
      </div>
    </div>
  );
}
