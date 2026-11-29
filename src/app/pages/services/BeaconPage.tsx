import { PlatformLanding } from "../../components/services/PlatformLanding";
import { platformById } from "../../config/services";
import beaconLogo from "../../../imports/edm73-logo.svg";

/** Beacon, written for a head teacher or a registrar. */
export function BeaconPage() {
  return <PlatformLanding platform={platformById("beacon")} logo={beaconLogo} />;
}
