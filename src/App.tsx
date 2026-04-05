import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Calculator from './pages/Calculator';
import Formulations from './pages/Formulations';
import FormulationDetail from './pages/FormulationDetail';
import Compare from './pages/Compare';
import Composer from './pages/Composer';
import Prices from './pages/Prices';
import Aquaculture from './pages/Aquaculture';
import Analytics from './pages/Analytics';
import Reference from './pages/Reference';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/formulations" element={<Formulations />} />
            <Route path="/formulations/:id" element={<FormulationDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/composer" element={<Composer />} />
            <Route path="/prices" element={<Prices />} />
            <Route path="/aquaculture" element={<Aquaculture />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reference" element={<Reference />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
