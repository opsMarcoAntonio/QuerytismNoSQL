import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen bg-paper text-ink font-sans flex flex-col">
      <header className="border-b border-stone-300 p-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif font-bold text-blood">
            <Link to="/">Querotism.</Link>
          </h1>
          <p className="mt-1 text-sm text-stone-600 italic">
            Catálogo de Tabus e Transgressões
          </p>
        </div>
        
        <nav className="flex gap-6 font-medium text-stone-700">
          <Link to="/" className="hover:text-blood transition-colors">Catálogo</Link>
          <Link to="/tabus" className="hover:text-blood transition-colors">+ Tabu</Link>
          <Link to="/transgressoes" className="hover:text-blood transition-colors">+ Transgressão</Link>
          <Link to="/acervo" className="hover:text-blood transition-colors">Acervo</Link>
        </nav>
      </header>

      <main className="flex-1 p-8 max-w-5xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
}