import { LayoutDashboard, ClipboardList } from "lucide-react";
import { Fragment } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // ← added useLocation
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import PropTypes from "prop-types";

const managerSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Tableau de bord",
    path: "/manager/dashboard",
    icon: <LayoutDashboard />,
  },

  {
    id: "orders",
    label: "Commandes",
    path: "/manager/orders",
    icon: <ClipboardList />,
  },

  // {
  //   id: "income",
  //   label: "Income",
  //   path: "/manager/income",
  //   icon: <ShoppingBasket />,
  // },
];

function MenuItems({ setOpen }) {
  const navigate = useNavigate();
  const location = useLocation(); // ← NEW: get current route

  return (
    <nav className="mt-6 flex flex-col gap-2">
      {managerSidebarMenuItems.map((menuItem) => {
        const isActive = location.pathname === menuItem.path;

        return (
          <button
            type="button"
            key={menuItem.id}
            onClick={() => {
              navigate(menuItem.path);
              if (setOpen) setOpen(false);
            }}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition-all
              ${
                isActive
                  ? "border border-red bg-red/10 text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-red/20 hover:text-foreground"
              }
            `}
          >
            <span className="shrink-0 [&>svg]:h-5 [&>svg]:w-5">{menuItem.icon}</span>
            <span>{menuItem.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function ManagerSideBar({ open, setOpen }) {
  const navigate = useNavigate();

  return (
    <Fragment>
      {/* Mobile Sidebar (Sheet) */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[min(18rem,85vw)] p-5">
          <div className="flex flex-col h-full">
            <SheetHeader className="border-b">
              <SheetTitle className="flex gap-2 mt-5 mb-5">
                <span className="gradient-heading text-2xl font-black">
                  Antirnet
                </span>
              </SheetTitle>
            </SheetHeader>
            <MenuItems setOpen={setOpen} />
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-background p-4 lg:flex">
        <div
          onClick={() => navigate("/manager/dashboard")}
          className="flex cursor-pointer items-center gap-2 mb-6"
        >
          <span className="gradient-heading text-2xl font-black">Antirnet</span>
        </div>
        <MenuItems />
      </aside>
    </Fragment>
  );
}

export default ManagerSideBar;

MenuItems.propTypes = {
  setOpen: PropTypes.func,
};

ManagerSideBar.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
};
