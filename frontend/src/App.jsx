import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Result from './pages/Result';
import Horoscope from './pages/Horoscope';
import './App.css'; // Optional extra styling
import { Star } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="min-h-screen relative text-white font-sans">
        {/* Animated stars background layer */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-50 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        
        <nav className="glass-panel sticky top-0 z-50 flex items-center justify-between px-8 py-4 m-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold neon-text text-purple-400">
            <Star className="text-purple-400" />
            AstroGen
          </Link>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-purple-400 transition">Home</Link>
            <Link to="/horoscope" className="hover:text-purple-400 transition">Daily Horoscope</Link>
          </div>
        </nav>

        <main className="relative z-10 max-w-6xl mx-auto p-4 flex flex-col items-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/result" element={<Result />} />
            <Route path="/horoscope" element={<Horoscope />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
