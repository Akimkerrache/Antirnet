import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";
import ShoppingFooter from "./footer";
function ShoppingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors">
      <div className="relative  flex">
        <ShoppingHeader />
      </div>
      <main className="flex-grow w-full">
        <Outlet />
      </main>
      <ShoppingFooter />
    </div>
  );
}

export default ShoppingLayout;
