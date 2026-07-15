import { BrowserRouter, Routes, Route } from 'react-router-dom';
import OrderIndex from './pages/OrderIndex';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rute halaman utama langsung diarahkan ke OrderIndex */}
        <Route path="/" element={<OrderIndex />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;