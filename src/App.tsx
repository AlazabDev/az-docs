import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Files from "./pages/Files";
import Activity from "./pages/Activity";
import Clients from "./pages/Clients";
import Settings from "./pages/Settings";
import StorageBrowser from "./pages/StorageBrowser";
import { Notifications, Help } from "./pages/Simple";
import { RequireAuth } from "./components/auth/RequireAuth";

import Documents from "./pages/Documents";
import DocumentDetail from "./pages/DocumentDetail";
import DaftraInvoices from "./pages/DaftraInvoices";
import SystemReport from "./pages/SystemReport";
import InvoiceView from "./pages/InvoiceView";
import UploadDocument from "./pages/UploadDocument";
import ReviewDocument from "./pages/ReviewDocument";
import Gallery from "./pages/Gallery";
import Users from "./pages/Users";
import Sync from "./pages/Sync";
import Quotes from "./pages/Quotes";
import QuoteReview from "./pages/QuoteReview";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RequireAuth>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/files" element={<Files />} />
            <Route path="/storage" element={<StorageBrowser />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/help" element={<Help />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/documents/:id" element={<DocumentDetail />} />
            <Route path="/daftra-invoices" element={<DaftraInvoices />} />
            <Route path="/system-report" element={<SystemReport />} />
            <Route path="/invoices/view/:id" element={<InvoiceView />} />
            <Route path="/upload" element={<UploadDocument />} />
            <Route path="/review/:id" element={<ReviewDocument />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/users" element={<Users />} />
            <Route path="/sync" element={<Sync />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/quote-review/:id" element={<QuoteReview />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RequireAuth>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
