import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWalletContext } from '../context/WalletContext';

const Connect = () => {
  const { connectWallet, walletAddress, isConnecting, error } = useWalletContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (walletAddress) {
      navigate('/dashboard');
    }
  }, [walletAddress, navigate]);

  return (
    <div className="connect-page">
      <div className="card connect-card">
        <h1>📦 ChainTrack</h1>
        <p>Connect your Web3 wallet to manage the supply chain securely on-chain.</p>
        
        <button 
          className="btn-primary connect-btn" 
          onClick={connectWallet}
          disabled={isConnecting}
        >
          {isConnecting ? 'Connecting...' : 'Connect MetaMask'}
        </button>
        
        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
};

export default Connect;
