

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home        from './pages/home';
import About       from './pages/About';
import Contact     from './pages/Contact';
import IdentifyURL from './pages/IdentifyURL';
import NotFound    from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/"        element={<Home />}        />
          <Route path="/about"   element={<About />}       />
          <Route path="/contact" element={<Contact />}     />
          <Route path="/identify" element={<IdentifyURL />} />
          <Route path="*"        element={<NotFound />}    />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}