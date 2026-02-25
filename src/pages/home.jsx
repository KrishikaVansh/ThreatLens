import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="hero">
        <h1>Catch phishing before it catches you.</h1>
        <p>Quickly analyze URLs and detect suspicious patterns.</p>
        <button onClick={() => navigate('/identify')}>Identify a URL</button>
      </div>

      <div className="card">
        <h3>Safety Tips</h3>
        <ul>
          <li>Always check for HTTPS</li>
          <li>Beware of strange domains</li>
          <li>Avoid links with IP addresses</li>
          <li>Never trust urgent login requests</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;