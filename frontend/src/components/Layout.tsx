import { Outlet } from "react-router-dom";
import { Nav } from "./chrome/Nav";
import { Footer } from "./chrome/Footer";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-parchment dark:bg-charcoal">
      <Nav />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
