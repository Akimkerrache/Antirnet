import {
  BadgeCheck,
  LayoutDashboard,
  ShoppingBasket,
  List,
  Image,
  ClipboardList,
} from "lucide-react";
import { Fragment } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // ← added useLocation
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";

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
    <nav className="mt-8 flex-col flex gap-2">
      {managerSidebarMenuItems.map((menuItem) => {
        const isActive = location.pathname === menuItem.path;

        return (
          <div
            key={menuItem.id}
            onClick={() => {
              navigate(menuItem.path);
              if (setOpen) setOpen(false);
            }}
            className={`flex cursor-pointer text-md items-center gap-2 rounded-md px-3 py-2 transition-all
              ${
                isActive
                  ? "bg-red/20 border border-red text-foreground font-medium shadow-sm"
                  : "text-muted-foreground hover:bg-red/20 hover:text-foreground"
              }
            `}
          >
            {menuItem.icon}
            <span>{menuItem.label}</span>
          </div>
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
        <SheetContent side="left" className="w-64">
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
      <aside className="hidden w-54 flex-col border-r bg-background p-4 lg:flex">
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
