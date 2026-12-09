import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import CityPage from '@/pages/CityPage';
import Book from '@/pages/Book';
import Blog from '@/pages/Blog';
import Article from '@/pages/Article';
import ServicePage from '@/pages/ServicePage';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { SplashScreen } from '@/components/SplashScreen';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/book" component={Book} />
      <Route path="/blog" component={Blog} />
      <Route path="/services/:slug" component={ServicePage} />
      <Route path="/blog/:slug" component={Article} />
      <Route path="/limo-service/:slug" component={CityPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SplashScreen />
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;