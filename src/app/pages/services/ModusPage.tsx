import { PlatformLanding } from "../../components/services/PlatformLanding";
import { platformById } from "../../config/services";
import modusLogo from "../../../imports/modus-logo.svg";

/** Modus, written for whoever gets the call when something breaks. */
export function ModusPage() {
  return <PlatformLanding platform={platformById("modus")} logo={modusLogo} />;
}
