import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Landing from '@/pages/Landing';
import Services from '@/pages/Services';
import WebsiteDevelopment from '@/pages/WebsiteDevelopment';
import AIAutomation from '@/pages/AIAutomation';
import FullStackApplications from '@/pages/FullStackApplications';
import CloudSupport from '@/pages/CloudSupport';
import About from '@/pages/About';
import Contact from '@/pages/Contact';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/website-development" element={<WebsiteDevelopment />} />
          <Route path="/services/ai-automation" element={<AIAutomation />} />
          <Route path="/services/full-stack" element={<FullStackApplications />} />
          <Route path="/services/cloud-support" element={<CloudSupport />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;