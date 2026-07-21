import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ScrollManager from "./ScrollManager";

/**
 * Root layout rendered by the router around every page: a fixed header,
 * the routed page content, and a footer. `ScrollManager` runs alongside
 * the routed content to keep scroll position correct on every navigation.
 */
const AppLayout = () => {
  return (
    <div>
      <ScrollManager />
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};

export default AppLayout;
