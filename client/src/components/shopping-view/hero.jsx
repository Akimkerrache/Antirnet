import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function Hero() {
  const { t } = useTranslation();
  const benefits = [
    {
      icon: Boxes,
      title: t("hero.products"),
      detail: t("hero.productsDetail"),
      className: "sm:col-span-2",
    },
    {
      icon: Truck,
      title: t("hero.delivery"),
      detail: t("hero.deliveryDetail"),
    },
    {
      icon: ShieldCheck,
      title: t("hero.payments"),
      detail: t("hero.paymentsDetail"),
    },
  ];

  return (
    <section className="relative isolate overflow-hidden px-3 pb-16 pt-10 sm:px-6 sm:pt-16">
      <div className="hero-glow hero-glow-blue" />
      <div className="hero-glow hero-glow-orange" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
          className="relative z-10"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-asugen-blue/20 bg-white/60 px-4 py-2 text-xs font-extrabold text-asugen-blue shadow-sm backdrop-blur-xl dark:bg-black/20 dark:text-blue-200"
          >
            <Sparkles className="h-4 w-4" />
            {t("hero.eyebrow")}
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="gradient-heading max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.045em] sm:text-6xl xl:text-7xl"
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-base font-medium leading-8 text-muted-foreground sm:text-lg"
          >
            {t("hero.description")}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full border-0 bg-asugen-orange px-7 font-black text-white shadow-xl shadow-asugen-orange/20 hover:bg-asugen-orange/90 hover:scale-[1.03]"
            >
              <Link to="/shop/listing">
                {t("hero.shopNow")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-asugen-blue/25 bg-white/50 px-7 font-black text-asugen-blue backdrop-blur-xl hover:bg-asugen-blue hover:text-white dark:bg-black/20 dark:text-blue-200"
            >
              <a href="#categories">{t("hero.categories")}</a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative grid gap-4 sm:grid-cols-2"
        >
          {benefits.map(({ icon: Icon, title, detail, className = "" }, index) => (
            <motion.article
              key={title}
              whileHover={{ y: -8, rotate: index === 1 ? -1 : 1 }}
              className={`glass-card group p-5 sm:p-6 ${className}`}
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-asugen-blue to-asugen-orange text-white shadow-lg shadow-asugen-blue/20">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-black">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
            </motion.article>
          ))}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="glass-panel col-span-full mt-1 flex items-center gap-3 rounded-2xl p-4"
          >
            <CheckCircle2 className="h-6 w-6 shrink-0 text-asugen-orange" />
            <div>
              <p className="font-black">{t("hero.trusted")}</p>
              <p className="text-xs text-muted-foreground">{t("hero.trustedDetail")}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
