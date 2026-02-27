import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { ChevronDown, Heart } from 'lucide-react';

export default function Hero() {
  const handleDiscover = () => {
    const timeline = document.getElementById('timeline');
    timeline?.scrollIntoView({ behavior: 'smooth' });
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#db2777', '#fbbf24', '#06b6d4'] // Pink-600, Amber-400, Cyan-500
    });
    window.dispatchEvent(new Event('activate-sound'));
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-white to-cyan-50 overflow-hidden px-4 text-center">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 2 }}
          className="absolute top-10 left-10 w-48 h-48 bg-pink-300 rounded-full blur-3xl opacity-40 mix-blend-multiply"
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 2, delay: 1 }}
          className="absolute bottom-10 right-10 w-64 h-64 bg-cyan-200 rounded-full blur-3xl opacity-40 mix-blend-multiply"
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-30 mix-blend-multiply"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10 flex flex-col items-center max-w-4xl mx-auto"
      >
        <div className="relative mb-10 group">
          <div className="absolute -inset-2 bg-gradient-to-r from-pink-500 via-amber-400 to-cyan-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white shadow-2xl">
            <img 
              src="/ma.jpg" 
              alt="Foto de Mamá" 
              className="w-full h-full object-cover object-[50%_80%] transform hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                e.currentTarget.src = "https://picsum.photos/seed/mom/800/800";
              }}
            />
          </div>
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute -bottom-2 -right-2 bg-white p-3 rounded-full shadow-lg text-pink-500"
          >
            <Heart fill="currentColor" size={32} />
          </motion.div>
        </div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-script text-5xl sm:text-6xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-6 drop-shadow-sm p-2 leading-tight"
        >
          ¡Feliz Cumpleaños, Mamá!
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-sans text-lg md:text-2xl text-gray-700 mb-8 md:mb-12 max-w-2xl font-light tracking-wide leading-relaxed px-2"
        >
          Un pequeño viaje por nuestros recuerdos juntos y todo el amor que nos has dado.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDiscover}
          className="group relative px-10 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white rounded-full shadow-xl hover:shadow-pink-500/30 transition-all duration-300 flex items-center gap-3 font-sans font-semibold tracking-wider text-lg overflow-hidden"
        >
          <span className="relative z-10">Descubre tu sorpresa</span>
          <ChevronDown className="relative z-10 group-hover:translate-y-1 transition-transform" />
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </motion.button>
      </motion.div>
    </section>
  );
}
