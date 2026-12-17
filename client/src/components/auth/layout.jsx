import { ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, Outlet } from "react-router-dom";

function AuthLayout() {
  const { t } = useTranslation();

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="hero-glow hero-glow-blue start-0 top-0" />
      <div className="hero-glow hero-glow-orange bottom-0 end-0" />
      <div className="glass-panel w-full max-w-lg rounded-3xl px-6 py-10 sm:px-10">
        <Link to="/shop/home" className="mx-auto flex w-fit items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-asugen-blue to-asugen-orange text-white">
            <ShoppingBag className="h-6 w-6" />
          </span>
          <span className="gradient-heading text-3xl font-black">
            {t("brand.name")}
          </span>
        </Link>
        <p className="mt-4 text-center text-sm font-semibold text-muted-foreground">
          {t("auth.welcome")}
        </p>
        <div className="my-7 h-px bg-border" />
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
