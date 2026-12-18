import { AlignJustify, LogOut, ExternalLink } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";
import PropTypes from "prop-types";

function ManagerHeader({ setOpen }) {
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser());
  }

  return (
    <header className="flex min-h-14 items-center justify-between gap-2 border-b bg-background px-3 py-2 sm:px-4">
      {/* Toggle menu (mobile) */}
      <Button
        onClick={() => setOpen(true)}
        variant="ghost"
        size="icon"
        className="shrink-0 lg:hidden"
        aria-label="Toggle navigation"
      >
        <AlignJustify className="h-5 w-5" />
        <span className="sr-only">Toggle Menu</span>
      </Button>

      {/* Right buttons */}
      <div className="flex min-w-0 flex-1 justify-end gap-1 sm:gap-2">
        {/* Accéder au site */}
        <a
          href="/shop/home"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open storefront"
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md bg-primary px-2.5 py-2 text-sm font-medium text-white shadow hover:bg-primary/90 sm:px-4"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Accueil</span>
        </a>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          aria-label="Logout"
          className="inline-flex min-h-10 shrink-0 items-center gap-2 px-2.5 py-2 text-sm font-medium shadow sm:px-4"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}

export default ManagerHeader;

ManagerHeader.propTypes = {
  setOpen: PropTypes.func.isRequired,
};
