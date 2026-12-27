import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ArticlePage from "./pages/ArticlePage";
import { LanguageProvider } from "./lib/language";

const App = () => (
  <LanguageProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/en" element={<Index />} />

        <Route
          path="/articles/:id"
          element={<ArticlePage language="ar" />}
        />
        <Route
          path="/en/articles/:id"
          element={<ArticlePage language="en" />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </LanguageProvider>
);

export default App;