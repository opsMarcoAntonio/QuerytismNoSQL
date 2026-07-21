import { useState, useEffect } from 'react';

export default function Tabus() {
  const [tabuForm, setTabuForm] = useState({
    nome_interdicao: '',
    categoria: '',
    descricao_sociologica: ''
  });
  
  const [listaTabus, setListaTabus] = useState([]);
  
  const API_URL = 'http://localhost:3000/api/tabus';

  // O useEffect agora gerencia a própria função de busca internamente
  useEffect(() => {
    const buscarDados = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setListaTabus(data);
      } catch (error) {
        console.error("Erro ao buscar tabus:", error);
      }
    };

    buscarDados();
  }, []); // Array vazio garante que rode apenas uma vez ao abrir a tela

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja apagar este tabu?")) return;
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setListaTabus(listaTabus.filter(t => t._id !== id));
      } else {
        alert('Erro ao tentar deletar o tabu.');
      }
    } catch (error) {
      console.error("Erro na requisição de exclusão:", error);
    }
  };

  const handleChange = (e) => {
    setTabuForm({ ...tabuForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tabuForm)
      });
      setTabuForm({ nome_interdicao: '', categoria: '', descricao_sociologica: '' }); 
      
      // Como inserimos um novo dado, buscamos a lista atualizada
      const res = await fetch(API_URL);
      const data = await res.json();
      setListaTabus(data);
    } catch (error) {
      console.error("Erro ao salvar a interdição:", error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* Coluna 1: Formulário de Cadastro */}
      <div>
        <h2 className="text-2xl font-serif font-bold text-blood mb-6">Catalogar Novo Tabu</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <div>
            <label className="block text-sm font-medium mb-1 text-stone-700">Nome da Interdição</label>
            <input 
              type="text" 
              name="nome_interdicao"
              value={tabuForm.nome_interdicao}
              onChange={handleChange}
              placeholder="Ex: Incesto, Profanação de Cadáveres..."
              className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-blood transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-stone-700">Categoria</label>
            <input 
              type="text" 
              name="categoria"
              value={tabuForm.categoria}
              onChange={handleChange}
              placeholder="Ex: Sexual, Funerária, Alimentar..."
              className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-blood transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-stone-700">Descrição Sociológica</label>
            <textarea 
              name="descricao_sociologica"
              value={tabuForm.descricao_sociologica}
              onChange={handleChange}
              placeholder="Fundamentação teórica do tabu..."
              className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:border-blood transition-colors min-h-[120px]"
              required
            />
          </div>

          <button 
            type="submit" 
            className="bg-ink text-white font-medium py-3 px-4 rounded hover:bg-blood transition-colors mt-2 cursor-pointer"
          >
            Salvar Interdição
          </button>
        </form>
      </div>

      {/* Coluna 2: Lista do Banco de Dados */}
      <div>
        <h2 className="text-2xl font-serif font-bold text-ink mb-6">Tabus Registrados</h2>
        <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2">
          
          {listaTabus.length === 0 ? (
            <p className="text-stone-500 italic">Nenhum tabu catalogado no banco de dados ainda.</p>
          ) : (
            listaTabus.map(tabu => (
              <div key={tabu._id} className="p-5 border border-stone-200 rounded bg-white shadow-sm hover:shadow-md transition-shadow relative group">
                <button
                  onClick={() => handleDelete(tabu._id)}
                  className="absolute top-4 right-4 px-2 py-1 text-xs bg-transparent text-blood border border-blood rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blood hover:text-white"
                  title="Deletar tabu"
                >
                  Excluir
                </button>
                <div className="flex justify-between items-start mb-3 pr-16">
                  <h3 className="font-bold text-lg text-blood">{tabu.nome_interdicao}</h3>
                  <span className="text-xs font-semibold bg-stone-100 text-stone-600 py-1 px-2 rounded border border-stone-200 uppercase tracking-wider">
                    {tabu.categoria}
                  </span>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">{tabu.descricao_sociologica}</p>
              </div>
            ))
          )}

        </div>
      </div>

    </div>
  );
}