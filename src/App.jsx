import { useState } from "react";
import { Toaster } from "sonner";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustBanner } from "./components/TrustBanner";
import { Features } from "./components/Features";
import { Mentor } from "./components/Mentor";
import { Research } from "./components/Research"; 
import { NotesPreview } from "./components/NotesPreview";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";
import { DropNotification } from "./components/DropNotification";
import { SyllabusModal } from "./components/SyllabusModal";
import { OfferNotification } from "./components/OfferNotification";
import { scrollToElement } from "./lib/scroll";
import "./App.css";

function App() {
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);

  return (
    <div className="App relative">
      <Navbar onEnroll={() => scrollToElement("pricing")} />
      
      <DropNotification onOpenModal={() => setIsSyllabusOpen(true)} />
      <SyllabusModal isOpen={isSyllabusOpen} onClose={() => setIsSyllabusOpen(false)} />
      
      <OfferNotification />

      <main>
        <Hero onPrimary={() => scrollToElement("pricing")} onSecondary={() => scrollToElement("mentor")} />
        <TrustBanner />
        <Features />
        <Mentor />
        <Research /> 
        
        {/* Render Notes Gallery before pricing */}
        <NotesPreview />
        
        <Pricing />
      </main>
      
      <Footer />
      
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}

export default App;
