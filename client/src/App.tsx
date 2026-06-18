import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import BlogSbpCircular102026 from "@/pages/blog-sbp-circular-10-2026";
import BlogPakistanVirtualAssetsAct2026 from "@/pages/blog-pakistan-virtual-assets-act-2026";
import BlogPvaraSandbox2026 from "@/pages/blog-pvara-sandbox-2026";
import BriefingPakistanVirtualAssets from "@/pages/briefing-pakistan-virtual-assets";
import Blogs from "@/pages/blogs";
import BlogWhatIsLayerZero2026 from "@/pages/blog-what-is-layer-zero-2026";
import BlogWhatVaspsMustPrepareBeforeApplyingInPakistan2026 from "@/pages/blog-what-vasps-must-prepare-before-applying-in-pakistan-2026";
import BlogPvaraLicensingFrameworkConsultation2026 from "@/pages/blog-pvara-licensing-framework-consultation-2026";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/blog/sbp-circular-10-banking-ban-lifted-2026" component={BlogSbpCircular102026} />
      <Route path="/blog/pakistan-virtual-assets-act-2026" component={BlogPakistanVirtualAssetsAct2026} />
      <Route path="/blog/pvara-opens-regulatory-sandbox-2026" component={BlogPvaraSandbox2026} />
      <Route path="/blog/what-is-layer-zero-building-pakistans-blockchain-and-digital-asset-ecosystem-2026" component={BlogWhatIsLayerZero2026} />
      <Route path="/blog/what-vasps-must-prepare-before-applying-in-pakistan-2026" component={BlogWhatVaspsMustPrepareBeforeApplyingInPakistan2026} />
      <Route path="/blog/pvara-licensing-framework-consultation-2026" component={BlogPvaraLicensingFrameworkConsultation2026} />
      <Route path="/briefing/pakistan-virtual-assets" component={BriefingPakistanVirtualAssets} />
      <Route path="/blogs" component={Blogs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
