import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Sun, Moon, Star, Briefcase, Heart, Flame } from 'lucide-react';

const ResultCard = ({ title, icon: Icon, content, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-panel p-6 flex flex-col gap-4 relative overflow-hidden group"
  >
    <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500">
      <Icon size={120} />
    </div>
    <div className="flex items-center gap-3 border-b border-white/10 pb-3">
      <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </div>
    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
      {content}
    </p>
  </motion.div>
);

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const report = location.state?.report;
  const user = location.state?.user;

  if (!report) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold neon-text mb-4">No Data Found</h2>
        <button onClick={() => navigate('/')} className="primary-btn">Go Back</button>
      </div>
    );
  }

  return (
    <div className="w-full pb-20">
      <div className="flex justify-between items-center mb-8">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-400 hover:text-white transition">
          <ArrowLeft size={20} /> Back
        </button>
        <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition glass-panel px-4 py-2 border-none">
          <Share2 size={16} /> Share Result
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 mb-2">
          {user.name}'s Cosmic Profile
        </h1>
        <p className="text-gray-400">Created for the exact moment of {user.dob} at {user.tob}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 text-center border-t-4 border-t-yellow-400"
        >
          <Sun className="mx-auto text-yellow-400 mb-3" size={32} />
          <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Sun Sign</p>
          <h2 className="text-3xl font-bold neon-text text-yellow-400">{report.zodiacSign}</h2>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 text-center border-t-4 border-t-gray-300"
        >
          <Moon className="mx-auto text-gray-300 mb-3" size={32} />
          <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Moon Sign</p>
          <h2 className="text-3xl font-bold neon-text text-gray-300">{report.moonSign}</h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 text-center border-t-4 border-t-purple-400"
        >
          <Star className="mx-auto text-purple-400 mb-3" size={32} />
          <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Rising Sign</p>
          <h2 className="text-3xl font-bold neon-text text-purple-400">{report.risingSign}</h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard title="Personality Analysis" icon={Flame} content={report.personality} delay={0.3} />
        <ResultCard title="Career Insights" icon={Briefcase} content={report.career} delay={0.4} />
        <ResultCard title="Love & Relationships" icon={Heart} content={report.love} delay={0.5} />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-panel p-6"
        >
          <h3 className="text-xl font-bold mb-4 border-b border-white/10 pb-3">Strengths & Weaknesses</h3>
          <div className="flex gap-8">
            <div className="flex-1">
              <h4 className="text-green-400 font-semibold mb-2">Strengths</h4>
              <ul className="list-disc list-inside text-gray-300 text-sm">
                {report.strengths.map((str, i) => <li key={i}>{str}</li>)}
              </ul>
            </div>
            <div className="flex-1">
              <h4 className="text-red-400 font-semibold mb-2">Weaknesses</h4>
              <ul className="list-disc list-inside text-gray-300 text-sm">
                {report.weaknesses.map((wk, i) => <li key={i}>{wk}</li>)}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Result;
