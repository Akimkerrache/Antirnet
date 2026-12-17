import {
  Check,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShoppingCart,
  Sun,
  UserCog,
} from "lucide-react";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { shoppingViewHeaderMenuItems } from "@/config";
import { useTheme } from "@/context/theme-context";
import { logoutUser } from "@/store/auth-slice";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import UserCartWrapper from "./cart-wrapper";
import Logo from "@/assets/logo.png";

const languages = [
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
  { code: "ar", label: "العربية", short: "AR" },
];

function Brand() {
  const { t } = useTranslation();

  return (
    <Link
      to="/shop/home"
      className="group flex shrink-0 items-center gap-3"
      aria-label={t("brand.name")}
    >
      <img src={Logo} alt="Asugen Logo" className="h-12" />
    </Link>
  );
}

function MenuItems({ onNavigate }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();
  const { t } = useTranslation();

  function handleNavigate(menuItem) {
    sessionStorage.removeItem("filters");
    const currentFilter =
      menuItem.id !== "home" &&
      menuItem.id !== "products" &&
      menuItem.id !== "search"
        ? { category: [menuItem.id] }
        : null;
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));

    if (location.pathname.includes("listing") && currentFilter) {
      setSearchParams(new URLSearchParams(`?category=${menuItem.id}`));
    } else {
      navigate(menuItem.path);
    }
    onNavigate?.();
  }

  return (
    <nav className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-2">
      {shoppingViewHeaderMenuItems.map((menuItem) => (
        <button
          type="button"
          onClick={() => handleNavigate(menuItem)}
          className={`rounded-full px-4 py-2 text-sm font-bold transition-all hover:bg-asugen-blue/10 hover:text-asugen-blue ${
            location.pathname.includes(
              menuItem.id === "home" ? "/home" : menuItem.id,
            )
              ? "bg-asugen-blue/10 text-asugen-blue"
              : "text-foreground/75"
          }`}
          key={menuItem.id}
        >
          {t(`nav.${menuItem.id}`)}
        </button>
      ))}
    </nav>
  );
}

function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const active =
    languages.find((language) => language.code === i18n.language) ||
    languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-10 gap-2 rounded-full px-3 text-xs font-black"
          aria-label={t("header.language")}
        >
          {active.short}
          <ChevronDown className="h-3.5 w-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass-panel min-w-40">
        <DropdownMenuLabel>{t("header.language")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => i18n.changeLanguage(language.code)}
            className="cursor-pointer justify-between font-semibold"
          >
            {language.label}
            {language.code === i18n.language && (
              <Check className="h-4 w-4 text-asugen-orange" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function HeaderRightContent({ onNavigate }) {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const [openCartSheet, setOpenCartSheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (user?.id) dispatch(fetchCartItems(user.id));
  }, [dispatch, user?.id]);

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "manager"
        ? "/manager/dashboard"
        : null;

  function handleNavigate(path) {
    navigate(path);
    onNavigate?.();
  }

  return (
    <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
      <LanguageSwitcher />
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="rounded-full"
        aria-label={t(
          theme === "dark" ? "header.themeLight" : "header.themeDark",
        )}
      >
        {theme === "dark" ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </Button>

      {!isAuthenticated ? (
        <Button
          onClick={() => handleNavigate("/auth/login")}
          className="rounded-full border-0 bg-asugen-orange px-5 font-extrabold text-white shadow-lg shadow-asugen-orange/20 hover:bg-asugen-orange/90"
        >
          {t("header.login")}
        </Button>
      ) : (
        <>
          <Sheet open={openCartSheet} onOpenChange={setOpenCartSheet}>
            <Button
              onClick={() => setOpenCartSheet(true)}
              variant="ghost"
              size="icon"
              className="relative rounded-full"
              aria-label={t("header.cart")}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-asugen-orange px-1 text-[10px] font-black text-white">
                {cartItems?.items?.length || 0}
              </span>
            </Button>
            <UserCartWrapper
              setOpenCartSheet={setOpenCartSheet}
              cartItems={cartItems?.items?.length ? cartItems.items : []}
            />
          </Sheet>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="rounded-full outline-none ring-asugen-blue transition focus-visible:ring-2"
                aria-label={t("header.welcome", { name: user?.userName })}
              >
                <Avatar className="h-10 w-10 border-2 border-white/40 shadow-md">
                  <AvatarFallback className="bg-gradient-to-br from-asugen-blue to-asugen-orange font-black text-white">
                    {user?.userName?.[0]?.toUpperCase() || "A"}
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-panel w-56">
              <DropdownMenuLabel>
                {t("header.welcome", { name: user?.userName })}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {dashboardPath && (
                <DropdownMenuItem onClick={() => handleNavigate(dashboardPath)}>
                  <LayoutDashboard className="me-2 h-4 w-4 text-asugen-blue" />
                  {t("header.dashboard")}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => handleNavigate("/shop/account")}>
                <UserCog className="me-2 h-4 w-4 text-asugen-blue" />
                {t("header.account")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => dispatch(logoutUser())}>
                <LogOut className="me-2 h-4 w-4 text-asugen-orange" />
                {t("header.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}
    </div>
  );
}

function ShoppingHeader() {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-2xl px-3 shadow-xl shadow-black/5 sm:px-5">
        <Brand />
        <div className="hidden lg:block">
          <MenuItems />
        </div>
        <div className="hidden lg:block">
          <HeaderRightContent />
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full lg:hidden"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">{t("nav.menu")}</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side={i18n.dir() === "rtl" ? "right" : "left"}
            className="glass-panel flex w-[300px] flex-col gap-6 border-white/20 pt-10 backdrop-blur-2xl"
          >
            <SheetHeader>
              <SheetTitle className="gradient-heading">
                {t("brand.name")}
              </SheetTitle>
            </SheetHeader>
            <MenuItems onNavigate={() => setMobileOpen(false)} />
            <div className="h-px bg-border" />
            <HeaderRightContent onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default ShoppingHeader;

MenuItems.propTypes = {
  onNavigate: PropTypes.func,
};

HeaderRightContent.propTypes = {
  onNavigate: PropTypes.func,
};
