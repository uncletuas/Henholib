import { createBrowserRouter, redirect } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { ContributePage } from "./pages/ContributePage";
import { ServicesPage } from "./pages/ServicesPage";
import { BeaconPage } from "./pages/services/BeaconPage";
import { ModusPage } from "./pages/services/ModusPage";
import { ServiceDetailPage } from "./pages/services/ServiceDetailPage";
import { RefundPolicyPage } from "./pages/RefundPolicyPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { InsightsPage } from "./pages/InsightsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { FounderPage } from "./pages/FounderPage";
import { NotFoundPage } from "./pages/NotFoundPage";

/**
 * The company pages. The site root and everything under the app (/portal, /rx…)
 * is served by the Loopital app on the same domain, so a client-side navigation
 * to "/" hands over with a full page load instead of rendering anything here.
 */
function toApp(path: string) {
  return () => {
    if (typeof window !== "undefined") window.location.replace(path);
    return null;
  };
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, loader: toApp("/") },
      { path: "about", Component: AboutPage },
      { path: "services", Component: ServicesPage },
      { path: "services/beacon", Component: BeaconPage },
      { path: "services/modus", Component: ModusPage },
      // One page per service (mobile apps, websites, games, AI...). Beacon and Modus
      // above are matched first because a static segment outranks a parameter.
      { path: "services/:slug", Component: ServiceDetailPage },
      // The old product pages are gone; anyone arriving on one lands in the app.
      // Beacon and Modus are the exception: they live on under /services now,
      // so their old URLs redirect rather than dumping the visitor at the app.
      { path: "products/beacon", loader: () => redirect("/services/beacon") },
      { path: "products/edm73", loader: () => redirect("/services/beacon") },
      { path: "products/modus", loader: () => redirect("/services/modus") },
      { path: "products/fms13", loader: () => redirect("/services/modus") },
      { path: "products", loader: toApp("/") },
      { path: "products/*", loader: toApp("/") },
      { path: "contact", Component: ContactPage },
      { path: "contribute", Component: ContributePage },
      { path: "insights", Component: InsightsPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "terms", Component: TermsPage },
      { path: "refund-policy", Component: RefundPolicyPage },
      // Internal. Noindex in seo-pages.
      { path: "onboarding", Component: OnboardingPage },
      { path: "tuamene.bestgod", Component: FounderPage },
      { path: "payment/callback", loader: () => redirect("/contact") },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
