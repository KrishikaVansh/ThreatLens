import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import analyzeUrl from '../utils/analyzeUrl';

function IdentifyURL() {
  const location   = useLocation();
  const initialUrl = (location.state && location.state.url) || '';
  const [url, setUrl]       = useState(initialUrl);
  const [result, setResult] = useState(null);

  function handleAnalyze(e) {
    e.preventDefault();
    if (!url) return;
    setResult(analyzeUrl(url));
  }

  return (
    <div className="page">
      <h2>Identify URL</h2>

      <form onSubmit={handleAnalyze} className="form">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL"
        />
        <button type="submit">Analyze</button>
      </form>

      {result && (
        <div className={`result ${result.level.replace(' ', '').toLowerCase()}`}>
          <h3>Result: {result.level}</h3>
          <p>Score: {result.score}/100</p>
          <ul>
            <li>HTTPS: {result.hasHttps ? 'Yes' : 'No'}</li>
            <li>Contains @: {result.hasAt ? 'Yes' : 'No'}</li>
            <li>Contains IP: {result.hasIp ? 'Yes' : 'No'}</li>
            <li>Suspicious Words: {result.suspiciousWords ? 'Yes' : 'No'}</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default IdentifyURL;