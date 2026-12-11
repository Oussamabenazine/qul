import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { Toaster } from '@workspace/qul-design-system/components/ui/toaster';
import { TooltipProvider } from '@workspace/qul-design-system/components/ui/tooltip';
import { ErrorBoundary } from '@/components/error-boundary';
import { LanguageProvider } from '@/lib/i18n';
import NotFound from '@/pages/not-found';
import HomePage from '@/pages/home';
import LessonPage from '@/pages/lesson';
import PracticePage from '@/pages/practice';
import QuizPage from '@/pages/quiz';
import ProgressPage from '@/pages/progress';
import OnboardingPage from '@/pages/onboarding';
import AssessmentPage from '@/pages/assessment';
import IdentityPage from '@/pages/identity';
import HelpPage from '@/pages/help';
import SettingsPage from '@/pages/settings';
import { Shell } from '@/components/shell';
import { ThemeProvider } from '@/lib/theme';
import { hasCompletedOnboarding } from '@/hooks/use-onboarding';
import {
  Route,
  Redirect,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();
  const pathname = location.split("?")[0];
  const onboardingFlow = ["/onboarding", "/assessment", "/identity"].includes(pathname);
  if (
    !hasCompletedOnboarding() &&
    !onboardingFlow &&
    !location.startsWith("/settings")
  ) {
    return <Redirect to="/onboarding" />;
  }

  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/onboarding" component={OnboardingPage} />
        <Route path="/assessment" component={AssessmentPage} />
        <Route path="/identity" component={IdentityPage} />
        <Route path="/help" component={HelpPage} />
        <Route path="/settings" component={SettingsPage} />
        <Route path="/lesson" component={LessonPage} />
        <Route path="/practice" component={PracticePage} />
        <Route path="/quiz" component={QuizPage} />
        <Route path="/progress" component={ProgressPage} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                <Shell>
                  <Router />
                </Shell>
              </WouterRouter>
              <Toaster />
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}

export default App;
