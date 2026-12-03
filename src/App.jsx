import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ClientMarquee from "./components/ClientMarquee";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import Quality from "./components/Quality";
import Insights from "./components/Insights";
import CtaSection from "./components/CtaSection";
import ContactFooter from "./components/ContactFooter";
import QuotePopup from "./components/QuotePopup";
import ThankYou from "./components/ThankYou";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Home() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <Header onOpenQuote={() => setQuoteOpen(true)} />
      <main id="main-content">
        <Hero onOpenQuote={() => setQuoteOpen(true)} />
        <ClientMarquee />
        <About />
        <WhyChooseUs />
        <Services onOpenQuote={() => setQuoteOpen(true)} />
        <Quality onOpenQuote={() => setQuoteOpen(true)} />
        <Insights />
        <CtaSection onOpenQuote={() => setQuoteOpen(true)} />
      </main>
      <ContactFooter onOpenQuote={() => setQuoteOpen(true)} />
      <QuotePopup open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}
