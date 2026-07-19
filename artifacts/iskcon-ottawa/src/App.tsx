import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Layout } from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import Prabhupada from './pages/Prabhupada';
import Library from './pages/Library';
import Festivals from './pages/Festivals';
import FestivalDetail from './pages/FestivalDetail';
import Gallery from './pages/Gallery';
import Shop from './pages/Shop';

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/prabhupada" component={Prabhupada} />
        <Route path="/library" component={Library} />
        <Route path="/festivals" component={Festivals} />
        <Route path="/festivals/:slug" component={FestivalDetail} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/shop" component={Shop} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
