import { useState } from 'react';
import './IPInput.css';

function IPInput({ onCheck }) {
  const [ipAddress, setIPAddress] = useState('');
  const [apiToken, setApiToken] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ipAddress.trim()) {
      onCheck(ipAddress.trim(), apiToken.trim() || null);
    }
  };

  const handleExampleClick = (exampleIP) => {
    setIPAddress(exampleIP);
  };

  return (
    <div className="ip-input-container">
      <div className="header">
        <h1>IP Address Checker</h1>
        <p className="subtitle">Check if an IP address is IPv4/IPv6 and whether it's in bogon ranges</p>
      </div>

      <form onSubmit={handleSubmit} className="ip-form">
        <div className="input-group">
          <input
            type="text"
            value={ipAddress}
            onChange={(e) => setIPAddress(e.target.value)}
            placeholder="Enter an IP address (e.g., 8.8.8.8 or 2001:4860:4860::8888)"
            className="ip-input"
            autoFocus
          />
          <button type="submit" className="check-button">
            Check IP
          </button>
        </div>

        <div className="token-section">
          <button
            type="button"
            onClick={() => setShowTokenInput(!showTokenInput)}
            className="token-toggle"
          >
            {showTokenInput ? '− Hide' : '+ Add'} IPinfo.io API Token (Optional)
          </button>

          {showTokenInput && (
            <div className="token-input-container">
              <input
                type="text"
                value={apiToken}
                onChange={(e) => setApiToken(e.target.value)}
                placeholder="Enter your IPinfo.io API token"
                className="token-input"
              />
              <p className="token-hint">
                Free tokens available at <a href="https://ipinfo.io/signup" target="_blank" rel="noopener noreferrer">ipinfo.io/signup</a>
              </p>
            </div>
          )}
        </div>

        <div className="examples">
          <span className="examples-label">Examples:</span>
          <button type="button" onClick={() => handleExampleClick('8.8.8.8')} className="example-btn">
            8.8.8.8
          </button>
          <button type="button" onClick={() => handleExampleClick('192.168.1.1')} className="example-btn">
            192.168.1.1
          </button>
          <button type="button" onClick={() => handleExampleClick('2001:4860:4860::8888')} className="example-btn">
            2001:4860:4860::8888
          </button>
          <button type="button" onClick={() => handleExampleClick('::1')} className="example-btn">
            ::1
          </button>
        </div>
      </form>
    </div>
  );
}

export default IPInput;
