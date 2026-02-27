import { motion } from 'motion/react';

const memories = [
  {
    id: 1,
    title: "Primeros Pasos",
    description: "Gracias mamita por siempre caminar a mi lado y mostrarme lo bueno y lo malo de la vida.",
    image: "/foto1.jpg", // Using local file path
    date: "El comienzo"
  },
  {
    id: 2,
    title: "Nuestras Aventuras",
    description: "Cada momento a tu lado lo valoro como el tesoro mas precioado de mi vida",
    image: "/foto2.jpg", // Using local file path
    date: "Momentos felices"
  },
  {
    id: 3,
    title: "Tu Apoyo Incondicional",
    description: "En mis momentos más difíciles, tus consejos y tu amor me llenaron de fortaleza para seguir adelante",
    image: "/foto3.jpg", // Using local file path
    date: "Siempre ahí"
  },
  {
    id: 4,
    title: "Celebrando la Vida",
    description: "Verte sonreír es el mejor regalo que la vida me puede dar.",
    image: "/foto4.jpg", // Using local file path
    date: "Hoy y siempre"
  }
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 bg-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-50 -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-50 translate-x-1/3"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="font-script text-5xl md:text-7xl text-pink-600 mb-4 md:mb-6 drop-shadow-sm">Nuestra Historia Juntos</h2>
          <div className="w-24 md:w-32 h-1.5 bg-gradient-to-r from-pink-400 via-amber-400 to-cyan-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-pink-200 via-purple-200 to-cyan-200"></div>

          <div className="space-y-16 md:space-y-32">
            {memories.map((memory, index) => (
              <motion.div 
                key={memory.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2 px-4">
                  <div className="relative group cursor-pointer perspective-1000">
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl rotate-3 opacity-30 group-hover:rotate-6 transition-transform duration-500 blur-sm"></div>
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[4/3] border-4 border-white transform transition-transform duration-500 group-hover:-translate-y-2">
                      <img 
                        src={memory.image} 
                        alt={memory.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                        onError={(e) => {
                           e.currentTarget.src = `https://picsum.photos/seed/${memory.id}/600/400`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                        <span className="text-white font-script text-3xl drop-shadow-lg">{memory.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline Dot (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white border-4 border-pink-400 rounded-full items-center justify-center z-10 shadow-lg">
                  <div className="w-4 h-4 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full"></div>
                </div>

                {/* Content Side */}
                <div className={`w-full md:w-1/2 px-4 text-center ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="font-sans font-bold text-3xl text-gray-800 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600 inline-block">
                    {memory.title}
                  </h3>
                  <p className="font-sans text-gray-600 leading-relaxed text-xl font-light">
                    "{memory.description}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
