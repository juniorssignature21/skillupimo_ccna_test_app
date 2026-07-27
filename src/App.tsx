import { ExamProvider } from "./context/ExamContext";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import Home from './pages/Home';
import Exam from './pages/Exam';
import Results from './pages/Results';
import Review from './pages/Review';
import Practice from './pages/Practice';
import NotFound from '@/pages/not-found'; // Assuming this exists or I will create a basic one

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ExamProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/exam" component={Exam} />
            <Route path="/results" component={Results} />
            <Route path="/review" component={Review} />
            <Route path="/practice" component={Practice} />
            <Route component={NotFound} />
          </Switch>
        </WouterRouter>
      </ExamProvider>
    </QueryClientProvider>
  );
}

export default App;
