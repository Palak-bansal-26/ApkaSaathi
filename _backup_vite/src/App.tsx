import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Dashboard from '@/pages/Dashboard';
import Home from '@/pages/Home';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />
      <Route
        path="/monitor"
        element={
          <Layout>
            <div className="p-4">Monitor Page (Coming Soon)</div>
          </Layout>
        }
      />
      <Route
        path="/alerts"
        element={
          <Layout>
            <div className="p-4">Alerts Page (Coming Soon)</div>
          </Layout>
        }
      />
      <Route
        path="/settings"
        element={
          <Layout>
            <div className="p-4">Settings Page (Coming Soon)</div>
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
