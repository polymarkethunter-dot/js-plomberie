import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "@/components/ScrollToTop";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import QuiSommesNous from "./pages/QuiSommesNous";
import Realisations from "./pages/Realisations";
import Tarifs from "./pages/Tarifs";
import Blog from "./pages/Blog";
import QueFaireFuiteEau from "./pages/blog/QueFaireFuiteEau";
import PurgerRadiateurs from "./pages/blog/PurgerRadiateurs";
import Contact from "./pages/Contact";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";

// Service pages
import RechercheFuite from "./pages/services/RechercheFuite";
import Chauffage from "./pages/services/Chauffage";
import Plomberie from "./pages/services/Plomberie";
import VMC from "./pages/services/VMC";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* Main pages */}
            <Route path="/qui-sommes-nous" element={<QuiSommesNous />} />
            <Route path="/realisations" element={<Realisations />} />
            <Route path="/tarifs" element={<Tarifs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/que-faire-fuite-eau" element={<QueFaireFuiteEau />} />
            <Route path="/blog/purger-radiateurs-hiver" element={<PurgerRadiateurs />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Service pages */}
            <Route path="/services/recherche-fuite" element={<RechercheFuite />} />
            <Route path="/services/chauffage" element={<Chauffage />} />
            <Route path="/services/plomberie" element={<Plomberie />} />
            <Route path="/services/vmc" element={<VMC />} />
            
            {/* Legal pages */}
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
