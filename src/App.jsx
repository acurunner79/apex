import Header from './components/Header';
import Hero from './components/Hero';
import Packages from './components/Packages';
import BeforeAfter from './components/BeforeAfter';
import DetailServices from './components/DetailServices';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Reviews from './components/Reviews';
import QuoteCTA from './components/QuoteCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * App
 * Renders the complete Apex Auto Detail Co. sample site.
 * This demo shows a premium automotive service website focused on packages,
 * visual results, add-on services, gallery presentation, and quote requests.
 */
const App = () => {
  return (
    <div className="app">
      <Header />

      <main>
        <Hero />
        <Packages />
        <BeforeAfter />
        <DetailServices />
        <Gallery />
        <Process />
        <Reviews />
        <QuoteCTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
