import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Moon, Sun } from 'lucide-react';
import axios from 'axios';

const Home = () => {
  const [formData, setFormData] = useState({ name: '', dob: '', tob: '', pob: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/astrology/generate', formData);
      const report = res.data.report;
      
      // Artificial delay for smooth animation
      setTimeout(() => {
        navigate('/result', { state: { report, user: formData } });
      }, 1000);
      
    } catch (err) {
      console.warn('Real backend failed, using mock data...', err.message);
      // Fallback dummy data if backend is offline
      setTimeout(() => {
        const dummyReport = {
          zodiacSign: "Scorpio",
          moonSign: "Taurus",
          risingSign: "Leo",
          personality: "Deeply intuitive, passionate, and relentlessly driven to uncover the hidden truths of the universe.",
          career: "Your investigative nature makes you excellent at roles requiring focus and strategic thinking.",
          love: "You seek total soul connection and honesty in your deeply bonded relationships.",
          strengths: ["Passionate", "Resourceful", "Brave"],
          weaknesses: ["Secretive", "Stubborn"]
        };
        navigate('/result', { state: { report: dummyReport, user: formData } });
      }, 1500);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center w-full mt-10"
    >
      <div className="absolute top-10 left-10 text-purple-600/20 blur-xl">
        <Moon size={200} />
      </div>
      <div className="absolute bottom-10 right-10 text-yellow-500/10 blur-xl">
        <Sun size={250} />
      </div>

      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 neon-text text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
        Discover Your Cosmic Blueprint
      </h1>
      <p className="text-gray-300 text-lg mb-12 text-center max-w-2xl">
        Enter your birth details to unlock deep, personalized astrological insights generated instantly for your unique cosmic alignment.
      </p>

      <form 
        onSubmit={handleGenerate} 
        className="glass-panel p-8 w-full max-w-md flex flex-col items-center relative z-10"
      >
        <div className="w-full mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
          <input 
            type="text" 
            required 
            placeholder="Nova"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        
        <div className="w-full mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-1">Date of Birth</label>
          <input 
            type="date" 
            required 
            value={formData.dob}
            onChange={(e) => setFormData({...formData, dob: e.target.value})}
          />
        </div>

        <div className="w-full mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-1">Time of Birth</label>
          <input 
            type="time" 
            required 
            value={formData.tob}
            onChange={(e) => setFormData({...formData, tob: e.target.value})}
          />
        </div>

        <div className="w-full mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-1">Place of Birth</label>
          <input 
            type="text" 
            required 
            placeholder="City, Country"
            value={formData.pob}
            onChange={(e) => setFormData({...formData, pob: e.target.value})}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="primary-btn w-full flex justify-center items-center gap-2"
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Sparkles size={20} />
            </motion.div>
          ) : (
            <>
              <Sparkles size={20} />
              Generate My Astrology Report
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default Home;
