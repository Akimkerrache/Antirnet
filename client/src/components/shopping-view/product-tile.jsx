import { motion } from "framer-motion";
import { ShoppingCart, Sparkles } from "lucide-react";
import PropTypes from "prop-types";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

function ShoppingProductTile({ product, handleAddtoCart }) {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const discount =
    product?.salePrice > 0 && product?.price > 0
      ? Math.round(((product.price - product.salePrice) / product.price) * 100)
      : 0;

  return (
    <>
      <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.2 }}>
        <Card className="glass-card group h-full overflow-hidden border-white/30 p-2 shadow-lg shadow-black/5">
          <button
            type="button"
            onClick={() => navigate(`/shop/product/${product?._id}`)}
            className="block w-full text-start"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-asugen-light/50 dark:bg-white/5">
              <img
                src={product?.images?.[0]}
                alt={product?.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {product?.totalStock === 0 ? (
                <Badge className="absolute start-3 top-3 rounded-full border-0 bg-asugen-dark/85 text-white">
                  {t("product.outOfStock")}
                </Badge>
              ) : product?.totalStock < 10 ? (
                <Badge className="absolute start-3 top-3 rounded-full border-0 bg-asugen-orange text-white">
                  {t("product.remaining", { count: product.totalStock })}
                </Badge>
              ) : discount > 0 ? (
                <Badge className="absolute start-3 top-3 rounded-full border-0 bg-asugen-orange text-white">
                  <Sparkles className="me-1 h-3 w-3" />
                  {t("product.sale", { percent: discount })}
                </Badge>
              ) : null}
            </div>
            <div className="p-3 pb-2">
              <h2 className="line-clamp-2 min-h-12 text-lg font-black leading-6">
                {product?.title}
              </h2>
              <div className="mt-2 flex min-h-5 items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
                <span className="truncate">
                  {typeof product?.category === "object"
                    ? product.category?.nameCat
                    : product?.category}
                </span>
                <span className="truncate">{product?.brand}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-2">
                <span
                  className={`font-black ${
                    product?.salePrice > 0
                      ? "text-sm text-muted-foreground line-through"
                      : "text-xl text-asugen-blue"
                  }`}
                >
                  {product?.price} DZD
                </span>
                {product?.salePrice > 0 && (
                  <span className="text-xl font-black text-asugen-orange">
                    {product.salePrice} DZD
                  </span>
                )}
              </div>
            </div>
          </button>
          <div className="grid grid-cols-[1fr_auto] gap-2 p-3 pt-2">
            <Button
              disabled={product?.totalStock === 0}
              className="rounded-xl border-0 bg-asugen-blue font-black text-white shadow-md shadow-asugen-blue/15 hover:bg-asugen-blue/90 hover:scale-[1.02]"
              onClick={() => {
                if (user) handleAddtoCart(product?._id, product?.totalStock);
                else setShowLoginModal(true);
              }}
            >
              <ShoppingCart className="me-2 h-4 w-4" />
              {product?.totalStock === 0 ? t("product.outOfStock") : t("product.add")}
            </Button>
            <Button
              variant="outline"
              className="rounded-xl border-asugen-orange/25 px-4 font-black text-asugen-orange hover:bg-asugen-orange hover:text-white"
              onClick={() => navigate(`/shop/product/${product?._id}`)}
              aria-label={t("product.order")}
            >
              →
            </Button>
          </div>
        </Card>
      </motion.div>

      <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
        <DialogContent className="glass-panel w-[90vw] max-w-md border-white/20">
          <DialogHeader className="text-start">
            <DialogTitle className="gradient-heading text-2xl font-black">
              {t("product.loginTitle")}
            </DialogTitle>
            <DialogDescription className="pt-2 text-base">
              {t("product.loginDescription")}
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 pt-2">
            <Button
              className="flex-1 border-0 bg-asugen-orange font-bold text-white hover:bg-asugen-orange/90"
              onClick={() => navigate("/auth/login")}
            >
              {t("header.login")}
            </Button>
            <Button
              variant="outline"
              className="flex-1 font-bold"
              onClick={() => setShowLoginModal(false)}
            >
              {t("product.cancel")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

ShoppingProductTile.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    category: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({ nameCat: PropTypes.string }),
    ]),
    brand: PropTypes.string,
    price: PropTypes.number.isRequired,
    salePrice: PropTypes.number,
    totalStock: PropTypes.number.isRequired,
  }).isRequired,
  handleAddtoCart: PropTypes.func.isRequired,
};

export default ShoppingProductTile;
