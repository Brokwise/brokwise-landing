import Navbar from "@/components/v2/Navbar";
import { fetchDirectoryLaunch, fetchMarketplaceLaunch } from "@/lib/directory/launch";

/**
 * The global navbar: every route gets the v2 navbar. Properties and Find a
 * Broker are linked only while the customer marketplace and the public
 * directory are live (admin Settings > Feature launches).
 */
const SiteNav = async () => {
  const [marketplace, directory] = await Promise.all([fetchMarketplaceLaunch(), fetchDirectoryLaunch()]);
  return <Navbar showProperties={marketplace.live} showDirectory={directory.live} />;
};

export default SiteNav;
