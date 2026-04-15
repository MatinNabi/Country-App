import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Details from './pages/Details';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ana səhifə - Ölkələrin siyahısı */}
        <Route path="/" element={<Home />} />
        
        {/* Detal səhifəsi - Ölkə kodu ilə (məs: /country/AZE) */}
        <Route path="/country/:id" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;