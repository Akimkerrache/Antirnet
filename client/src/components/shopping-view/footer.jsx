import { Mail, MapPin, ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Logo from "@/assets/logo.png";

function ShoppingFooter() {
  const { t } = useTranslation();

  return (
    <footer className="px-3 pb-3 pt-20 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/15 bg-asugen-dark text-white shadow-2xl">
        <div className="grid gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
          <div>
            <div className="flex items-center gap-3">
              <img src={Logo} alt="Asugen Logo" className="h-14" />
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
              {t("footer.description")}
            </p>
          </div>
          <div>
            <h2 className="font-black text-asugen-orange">
              {t("footer.shopping")}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <Link
                  className="transition hover:text-white"
                  to="/shop/listing"
                >
                  {t("footer.products")}
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-white"
                  to="/shop/home#deals"
                >
                  {t("footer.deals")}
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-white"
                  to="/shop/contact"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-black text-blue-300">
              {t("footer.information")}
            </h2>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-asugen-orange" />
                {t("footer.location")}
              </p>
              <a
                className="flex items-center gap-2 transition hover:text-white"
                href="mailto:contact@asugen.com"
              >
                <Mail className="h-4 w-4 shrink-0 text-asugen-orange" />
                {t("footer.email")}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-white/45">
          © {new Date().getFullYear()} {t("brand.name")}. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}

export default ShoppingFooter;
