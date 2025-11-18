import { useState } from 'react';
import IPInput from './components/IPInput';
import ResultsDisplay from './components/ResultsDisplay';
import ThemeToggle from './components/ThemeToggle';
import { detectIPType } from './utils/ipValidator';
import { checkBogon } from './utils/bogonChecker';
import { fetchIPInfo } from './utils/ipinfoAPI';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async (ip, token) => {
    setLoading(true);
    setResult(null);

    try {
      // Detect IP type
      const type = detectIPType(ip);

      if (!type) {
        setResult({
          error: 'Invalid IP address. Please enter a valid IPv4 or IPv6 address.'
        });
        setLoading(false);
        return;
      }

      // Check if it's a bogon IP
      const bogonInfo = checkBogon(ip, type);

      // If it's a public IP (not bogon), fetch info from ipinfo.io
      let ipInfo = null;
      if (!bogonInfo.isBogon) {
        ipInfo = await fetchIPInfo(ip, token);
      }

      setResult({
        ip,
        type,
        bogonInfo,
        ipInfo
      });
    } catch (error) {
      setResult({
        error: `An error occurred: ${error.message}`
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <ThemeToggle />
      <IPInput onCheck={handleCheck} />

      {loading && (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Analyzing IP address...</p>
        </div>
      )}

      {!loading && result && <ResultsDisplay result={result} />}

      <footer className="app-footer">
        <p>
          Built with React • Data from{' '}
          <a href="https://ipinfo.io" target="_blank" rel="noopener noreferrer">
            IPinfo.io
          </a>{' '}
          • Bogon ranges reference:{' '}
          <a href="https://ipinfo.io/bogon" target="_blank" rel="noopener noreferrer">
            ipinfo.io/bogon
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
