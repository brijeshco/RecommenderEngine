import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Discover from "@/pages/discover";
import Categories from "@/pages/categories";
import Reviews from "@/pages/reviews";
import About from "@/pages/about";
import NewsletterDetail from "@/pages/newsletter-detail";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/discover" component={Discover}/>
      <Route path="/categories" component={Categories}/>
      <Route path="/reviews" component={Reviews}/>
      <Route path="/about" component={About}/>
      <Route path="/newsletter/:id" component={NewsletterDetail}/>
      {/* Fallback to 404 */}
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
