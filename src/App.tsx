import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Grade10Form from "./components/forms/Grade10Form";
import Grade12Form from "./components/forms/Grade12Form";
import GraduateForm from "./components/forms/GraduateForm";
import MockTestInterface from "./components/test/MockTestInterface";
import  {Login}  from "./pages/Login";
import Signup from "./pages/Signup";

  


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/assessment/grade10" element={<Grade10Form />} />
          <Route path="/assessment/grade12" element={<Grade12Form />} />
          <Route path="/assessment/graduate" element={<GraduateForm />} />
          <Route path="/test/mock" element={<MockTestInterface />} />
          <Route path="/login" element={<Login />} />
           <Route path="/signup" element={<Signup />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
