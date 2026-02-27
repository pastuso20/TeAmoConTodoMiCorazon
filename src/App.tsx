import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Messages from './components/Messages';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import FloatingConfetti from './components/FloatingConfetti';

export default function App() {
  return (
    <div className="min-h-screen bg-pink-50/30 font-sans selection:bg-pink-200 selection:text-pink-900">
      <FloatingConfetti />
      <MusicPlayer />
      <Hero />
      <Timeline />
      <Messages />
      <Footer />
    </div>
  );
}
