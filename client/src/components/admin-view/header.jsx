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
    <header className="flex items-center justify-between px-4 py-3 bg-background border-b">
      {/* Toggle menu (mobile) */}
      <Button onClick={() => setOpen(true)} className="lg:hidden sm:block">
        <AlignJustify />
        <span className="sr-only">Toggle Menu</span>
      </Button>

      {/* Right buttons */}
      <div className="flex flex-1 justify-end gap-2">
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
          className="inline-flex gap-2 items-center rounded-md px-4 py-2 text-sm font-medium shadow bg-primary text-white hover:bg-primary/90"
        >
          <ExternalLink />
          Accueil
        </a>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          className="inline-flex gap-2 items-center rounded-md px-4 py-2 text-sm font-medium shadow"
        >
          <LogOut />
          Logout
        </Button>
      </div>
    </header>
  );
}

export default AdminHeader;
