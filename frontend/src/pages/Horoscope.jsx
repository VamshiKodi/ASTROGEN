import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const signs = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const Horoscope = () => {
  const [selectedSign, setSelectedSign] = useState(null);
  const [horoscopeText, setHoroscopeText] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchHoroscope = async (sign) => {
    setSelectedSign(sign);
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/astrology/horoscope/${sign}`);
      setHoroscopeText(res.data.horoscope);
    } catch (err) {
      console.warn("Backend unavailable, using mock:", err.message);
      // Fallback
      setHoroscopeText(`Today is a day of deep reflection for ${sign}. The cosmic energies favor bold decisions and taking leaps of faith.`);
    }
    setLoading(false);
  };

  return (
    <div className="w-full pt-10 pb-20 relative px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 mb-4">
          Daily Horoscopes
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Select your zodiac sign to read your personalized cosmic guidance for today.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {signs.map((sign, index) => (
          <motion.div 
            key={sign}
            onClick={() => fetchHoroscope(sign)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(168, 85, 247, 0.4)" }}
            className={`glass-panel p-6 flex flex-col items-center justify-center cursor-pointer text-center group ${selectedSign === sign ? 'border-purple-500 bg-purple-900/20' : ''}`}
          >
            <div className="w-16 h-16 rounded-full bg-purple-900/40 flex items-center justify-center mb-4 border border-purple-500/30 group-hover:border-purple-400 transition-colors">
              <span className="text-2xl font-serif text-purple-300">{sign[0]}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-200 group-hover:text-purple-300 transition-colors">{sign}</h3>
          </motion.div>
        ))}
      </div>

      {selectedSign && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 glass-panel p-8 max-w-3xl mx-auto text-center border-t-4 border-purple-500"
        >
          <h2 className="text-2xl font-bold mb-4 neon-text text-purple-300">{selectedSign} Daily Reading</h2>
          {loading ? (
            <div className="animate-pulse text-gray-400">Consulting the stars...</div>
          ) : (
            <p className="text-lg text-gray-200 leading-relaxed font-light">{horoscopeText}</p>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Horoscope;
