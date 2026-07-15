import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import OrderIndex from './pages/OrderIndex';
import OrderCreate from './pages/OrderCreate';
import FinanceIndex from './pages/FinanceIndex';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Menu Dashboard */}
          <Route path="/" element={<Dashboard />} />
          
          {/* Menu Rekap Orderan */}
          <Route path="/orders" element={<OrderIndex />} />
          <Route path="/create" element={<OrderCreate />} />

          {/* Menu Rekap Keuangan */}
          <Route path="/finance" element={<FinanceIndex />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;