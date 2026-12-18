import {
  AlignJustify,
  LogOut,
  ExternalLink,
  ChevronDown,
  Check,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/context/theme-context";
import PropTypes from "prop-types";

const languages = [
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
  { code: "ar", label: "العربية", short: "AR" },
];

function AdminHeader({ setOpen }) {
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  function handleLogout() {
    dispatch(logoutUser());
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

  return (
    <header className="flex min-h-14 items-center justify-between gap-2 border-b bg-background px-3 py-2 sm:px-4">
      {/* Toggle menu (mobile) */}
      <Button
        onClick={() => setOpen(true)}
        variant="ghost"
        size="icon"
        className="shrink-0 lg:hidden"
        aria-label={t("nav.menu")}
      >
        <AlignJustify className="h-5 w-5" />
        <span className="sr-only">Toggle Menu</span>
      </Button>

      {/* Right buttons */}
      <div className="flex min-w-0 flex-1 justify-end gap-1 sm:gap-2">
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
          aria-label={t("header.logout")}
          className="inline-flex min-h-10 shrink-0 items-center gap-2 px-2.5 py-2 text-sm font-medium shadow sm:px-4"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}

export default AdminHeader;

AdminHeader.propTypes = {
  setOpen: PropTypes.func.isRequired,
};
