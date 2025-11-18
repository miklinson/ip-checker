import { parseLocation, parseOrgInfo } from '../utils/ipinfoAPI';
import './ResultsDisplay.css';

function ResultsDisplay({ result }) {
  if (!result) return null;

  const { ip, type, bogonInfo, ipInfo, error } = result;

  if (error) {
    return (
      <div className="results-container">
        <div className="error-box">
          <h3>❌ Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const location = ipInfo?.data?.loc ? parseLocation(ipInfo.data.loc) : null;
  const orgInfo = ipInfo?.data?.org ? parseOrgInfo(ipInfo.data.org) : null;

  return (
    <div className="results-container">
      <div className="result-section">
        <h2>IP Address Analysis</h2>

        <div className="info-card">
          <div className="info-row">
            <span className="label">IP Address:</span>
            <span className="value mono">{ip}</span>
          </div>
          <div className="info-row">
            <span className="label">IP Version:</span>
            <span className={`value badge ${type === 'IPv4' ? 'badge-v4' : 'badge-v6'}`}>
              {type}
            </span>
          </div>
        </div>
      </div>

      <div className="result-section">
        <h2>Bogon Status</h2>

        <div className={`status-card ${bogonInfo.isBogon ? 'status-bogon' : 'status-public'}`}>
          <div className="status-header">
            <span className="status-icon">{bogonInfo.isBogon ? '🚫' : '✅'}</span>
            <span className="status-title">
              {bogonInfo.isBogon ? 'Bogon IP Address' : 'Public IP Address'}
            </span>
          </div>

          {bogonInfo.isBogon && (
            <>
              <div className="info-row">
                <span className="label">CIDR Range:</span>
                <span className="value mono">{bogonInfo.range}</span>
              </div>
              <div className="info-row">
                <span className="label">Description:</span>
                <span className="value">{bogonInfo.description}</span>
              </div>
              <div className="bogon-notice">
                <p>⚠️ This IP address is reserved and should not appear on the public internet. It cannot be geolocated as it doesn't belong to a specific user or server.</p>
              </div>
            </>
          )}

          {!bogonInfo.isBogon && (
            <p className="public-notice">
              This IP address is routable on the public internet and can be geolocated.
            </p>
          )}
        </div>
      </div>

      {!bogonInfo.isBogon && ipInfo && (
        <div className="result-section">
          <h2>IPinfo.io Details</h2>

          {ipInfo.success ? (
            <div className="info-card">
              {ipInfo.data.hostname && (
                <div className="info-row">
                  <span className="label">Hostname:</span>
                  <span className="value mono">{ipInfo.data.hostname}</span>
                </div>
              )}

              {(ipInfo.data.city || ipInfo.data.region || ipInfo.data.countryName) && (
                <div className="info-row">
                  <span className="label">Location:</span>
                  <span className="value">
                    {[ipInfo.data.city, ipInfo.data.region, ipInfo.data.countryName]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                </div>
              )}

              {ipInfo.data.country && (
                <div className="info-row">
                  <span className="label">Country Code:</span>
                  <span className="value">{ipInfo.data.country}</span>
                </div>
              )}

              {ipInfo.data.continent && (
                <div className="info-row">
                  <span className="label">Continent:</span>
                  <span className="value">{ipInfo.data.continent}</span>
                </div>
              )}

              {location && (
                <div className="info-row">
                  <span className="label">Coordinates:</span>
                  <span className="value">
                    {location.lat}, {location.lng}
                    <a
                      href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="map-link"
                    >
                      View on Map
                    </a>
                  </span>
                </div>
              )}

              {orgInfo && orgInfo.name && (
                <div className="info-row">
                  <span className="label">Organization:</span>
                  <span className="value">{orgInfo.name}</span>
                </div>
              )}

              {(orgInfo?.asn || ipInfo.data.asn) && (
                <div className="info-row">
                  <span className="label">ASN:</span>
                  <span className="value mono">{orgInfo?.asn || ipInfo.data.asn}</span>
                </div>
              )}

              {ipInfo.data.asName && (
                <div className="info-row">
                  <span className="label">AS Name:</span>
                  <span className="value">{ipInfo.data.asName}</span>
                </div>
              )}

              {ipInfo.data.timezone && (
                <div className="info-row">
                  <span className="label">Timezone:</span>
                  <span className="value">{ipInfo.data.timezone}</span>
                </div>
              )}

              {ipInfo.data.postal && (
                <div className="info-row">
                  <span className="label">Postal Code:</span>
                  <span className="value">{ipInfo.data.postal}</span>
                </div>
              )}

              <div className="api-footer">
                <p>Data provided by <a href="https://ipinfo.io" target="_blank" rel="noopener noreferrer">IPinfo.io</a></p>
              </div>
            </div>
          ) : (
            <div className="error-box">
              <p>⚠️ Failed to fetch IP details: {ipInfo.error}</p>
              <p className="hint">Try adding an API token for better reliability and more data.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ResultsDisplay;
