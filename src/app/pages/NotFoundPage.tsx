import { Link } from "react-router";
import { PageHero } from "../components/os/Layout";

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh]">
      <PageHero title="This page isn't here." lede="It may have moved, or the link may be wrong. These will get you back on track.">
        <a href="/" className="os-btn">
          Open Loopital
        </a>
        <Link to="/contact" className="os-btn-line">
          Contact us
        </Link>
      </PageHero>
    </div>
  );
}
