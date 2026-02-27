import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const messages = [
  {
    id: 1,
    text: "Mamá, gracias por ser esa mujer que cada dia me llena de orgullo decir que soy tu hijo, tu manera de ser y la manera en que has luchado para salir adelante sola, son mi inspiracion para el hombre en el que me estoy convirtiendo", 
    author: "Tu hijo que te adora"
  },
  {
    id: 2,
    text: "No hay palabras suficientes para agradecerte todo lo que has hecho por mí. Eres todo para mi en esta vida", 
    author: "Dios te bendiga siempre mamita hermosa"
  },
  {
    id: 3,
    text: "Que esta fecha sea un recordatorio de la gran mujer que eres, pero además para mi tambien la mejor mamá del mundo. Que este dia este lleno de tanta alegría como la que tú traes a nuestras vidas. ¡Te mereces el universo entero!", 
    author: "Te Amo Con Todas Las Fuerzas De Mi Corazón"
  }
];

export default function Messages() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-pink-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 text-pink-200 transform -rotate-12 text-9xl font-script">Love</div>
        <div className="absolute bottom-10 right-10 text-purple-200 transform rotate-12 text-9xl font-script">Mom</div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-script text-4xl md:text-7xl text-pink-600 mb-4 drop-shadow-sm">Mensajes de Amor Para El Amor de Mi Vida</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-pink-100 flex flex-col items-center text-center relative group hover:shadow-2xl hover:shadow-pink-100 transition-all duration-300"
            >
              <div className="absolute -top-6 bg-gradient-to-r from-pink-400 to-purple-500 text-white p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                <Quote size={24} fill="currentColor" />
              </div>
              
              <div className="mt-8 mb-6">
                <p className="font-sans text-gray-700 italic text-lg leading-relaxed">
                  "{msg.text}"
                </p>
              </div>
              
              <div className="mt-auto w-full pt-6 border-t border-pink-50">
                <p className="font-script text-3xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">{msg.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
