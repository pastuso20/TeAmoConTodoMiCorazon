import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white py-16 text-center relative border-t border-pink-100">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="inline-block p-5 bg-pink-50 rounded-full mb-6">
            <Heart className="text-pink-500 w-14 h-14 animate-pulse" fill="currentColor" />
          </div>
          <h2 className="font-script text-5xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-6">
            Con todo mi amor
          </h2>
          <p className="font-sans text-lg md:text-xl text-gray-600 mb-8">
            Tu Hijo que te ama más que a nada.
          </p>
        </motion.div>

        <div className="text-sm text-gray-400 font-sans">
          <p>Hecho con ❤️ especialmente para ti</p>
        </div>
      </div>
    </footer>
  );
}
