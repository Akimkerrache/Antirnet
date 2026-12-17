import { useTranslation } from "react-i18next";
import { Link, Outlet } from "react-router-dom";
import LoginImage from "@/assets/login.jpg";
import Logo from "@/assets/logo.png";

function AuthLayout() {
  const { t } = useTranslation();

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10"
      style={{
        backgroundImage: `url(${LoginImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="glass-panel w-full max-w-lg rounded-3xl px-6 py-10 sm:px-10">
        <Link to="/shop/home" className="mx-auto flex w-fit items-center gap-3">
          <img src={Logo} alt="Logo" className="h-16 w-auto" />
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
