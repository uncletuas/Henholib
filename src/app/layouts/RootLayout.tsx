import { Outlet, useLocation } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { AdPixel } from "../components/AdPixel";
import { NotifyVisitors } from "../components/NotifyVisitors";
import { ScrollToTop } from "../components/ScrollToTop";
import { Seo } from "../components/Seo";
import { NetworkBackdrop } from "../components/os/NetworkBackdrop";
import { getPageSeo } from "../config/seo-pages";

/**
 * Every company page sits inside `.site`, the design layer shared with os.loopital.com
 * (src/styles/site.css), on the same living map of Africa. `.site` is its own stacking
 * context, so the map's canvas paints above the white ground and beneath every band.
 * Bands that should let the map show through are transparent or `--os-ground-2`; the
 * navbar, the footer, cards and photographs stay opaque.
 */
export function RootLayout() {
  const location = useLocation();
  const seo = getPageSeo(location.pathname);

  return (
    <div className="site min-h-screen flex flex-col" style={{ background: "#FFFFFF" }}>
      <NetworkBackdrop key={location.pathname} />
      <Seo {...seo} path={location.pathname} />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
      <AdPixel />
      <NotifyVisitors />
    </div>
  );
}
