import React from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import { UIProvider } from './context/UIContext';
import Routing from './routing';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import './index.css';

const AppLayout = () => {
  const location = useLocation();
  const isConnectPage = location.pathname === '/';

  if (isConnectPage) {
    return <Routing />;
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main className="page-container">
          <Routing />
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <WalletProvider>
        <UIProvider>
          <AppLayout />
        </UIProvider>
      </WalletProvider>
    </Router>
  );
};

export default App;