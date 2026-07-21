import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Tabus from './pages/Tabus';
import Transgressoes from './pages/Transgressoes';
import Acervo from './pages/Acervo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tabus" element={<Tabus />} />
          <Route path="transgressoes" element={<Transgressoes />} />
          <Route path="acervo" element={<Acervo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;