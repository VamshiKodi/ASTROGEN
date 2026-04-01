// Mock AI astrological generation

const zodiacSigns = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const getZodiacSign = (day, month) => {
  if((month == 1 && day <= 20) || (month == 12 && day >=22)) return "Capricorn";
  if((month == 1 && day >= 21) || (month == 2 && day <= 18)) return "Aquarius";
  if((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces";
  if((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries";
  if((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus";
  if((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini";
  if((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer";
  if((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo";
  if((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo";
  if((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra";
  if((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio";
  if((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius";
  return "Unknown";
};

exports.generateReport = async (req, res) => {
  const { name, dob, tob, pob } = req.body;
  if (!name || !dob) {
    return res.status(400).json({ error: "Name and Date of Birth are required." });
  }

  const date = new Date(dob);
  const sunSign = getZodiacSign(date.getDate(), date.getMonth() + 1);

  // Mocking Moon Sign and Rising Sign for simplicity
  const moonSign = zodiacSigns[Math.floor(Math.random() * zodiacSigns.length)];
  const risingSign = zodiacSigns[Math.floor(Math.random() * zodiacSigns.length)];

  const report = {
    zodiacSign: sunSign,
    moonSign,
    risingSign,
    personality: "You are driven by a deep sense of purpose and a desire to make a lasting impact. Your natural charisma draws people to you.",
    career: "Your career path will see significant growth in areas requiring creative problem-solving and communication.",
    love: "In love, you thrive when there is mutual respect and intellectual stimulation.",
    strengths: ["Creative", "Determined", "Intuitive"],
    weaknesses: ["Impulsive", "Overly critical at times"]
  };

  res.json({ success: true, report });
};

exports.getHoroscope = async (req, res) => {
  const { sign } = req.params;
  
  const dailyHoroscope = `Today is a day of deep reflection for ${sign}. The cosmic energies favor bold decisions and taking leaps of faith. Trust your intuition.`;

  res.json({ success: true, horoscope: dailyHoroscope, sign });
};
