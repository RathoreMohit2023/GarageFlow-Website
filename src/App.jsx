import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Platforms from './components/Platforms';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Platforms />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
