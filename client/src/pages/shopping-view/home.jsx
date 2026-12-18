import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import Hero from "@/components/shopping-view/hero";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { fetchAllCategories } from "@/store/admin/category-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import {
  fetchAllFilteredProducts,
  fetchTodaysDeals,
} from "@/store/shop/products-slice";
import { LoaderCircle } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="gradient-heading text-3xl font-black tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ShoppingHome() {
  const {
    productList,
    todaysDeals,
    isFilteredProductsLoading,
    isDealsLoading,
  } = useSelector(
    (state) => state.shopProducts,
  );
  const { user } = useSelector((state) => state.auth);
  const { categoryList, isLoading: isCategoriesLoading } = useSelector(
    (state) => state.adminCategory,
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();

  function handleAddtoCart(productId) {
    dispatch(addToCart({ userId: user?.id, productId, quantity: 1 })).then(
      (data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast({ title: t("home.addedToCart") });
        }
      },
    );
  }

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      }),
    );
    dispatch(fetchTodaysDeals());
    dispatch(fetchAllCategories());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen flex-col pt-20">
      <Hero />

      <section id="categories" className="scroll-mt-28 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title={t("home.shopByCategory")}
            subtitle={t("home.categorySubtitle")}
          />
          {isCategoriesLoading ? (
            <div className="flex justify-center py-10">
              <LoaderCircle
                aria-label={t("listing.searching")}
                className="h-8 w-8 animate-spin text-asugen-blue"
              />
            </div>
          ) : categoryList?.length ? (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ staggerChildren: 0.06 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
            >
              {categoryList.map((categoryItem) => (
                <motion.button
                  variants={reveal}
                  whileHover={{ y: -8 }}
                  type="button"
                  key={categoryItem._id}
                  onClick={() =>
                    navigate(`/shop/listing?category=${categoryItem._id}`)
                  }
                  className="glass-card group overflow-hidden p-3 text-start"
                >
                  <div className="aspect-square overflow-hidden rounded-2xl bg-asugen-light/60 dark:bg-white/5">
                    <img
                      src={categoryItem.image}
                      alt={categoryItem.nameCat}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <span className="mt-4 block px-1 pb-1 text-center text-sm font-black sm:text-base">
                    {categoryItem.nameCat}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-muted-foreground">
              {t("home.emptyCategories")}
            </p>
          )}
          <div className="mt-10 text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-asugen-blue/30 bg-white/50 font-black text-asugen-blue backdrop-blur-xl hover:bg-asugen-blue hover:text-white dark:bg-black/20 dark:text-blue-200"
            >
              <Link to="/shop/listing">{t("home.allProducts")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        id="deals"
        className="scroll-mt-28 bg-gradient-to-b from-asugen-blue/[0.05] to-transparent px-4 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title={t("home.deals")}
            subtitle={t("home.dealsSubtitle")}
          />
          {isDealsLoading ? (
            <div className="flex justify-center py-10">
              <LoaderCircle
                aria-label={t("listing.searching")}
                className="h-8 w-8 animate-spin text-asugen-blue"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {todaysDeals?.map((productItem, index) => (
                <motion.div
                  key={productItem._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(index * 0.05, 0.3) }}
                >
                  <ShoppingProductTile
                    product={productItem}
                    handleAddtoCart={handleAddtoCart}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={t("home.featured")} />
          {isFilteredProductsLoading ? (
            <div className="flex justify-center py-10">
              <LoaderCircle
                aria-label={t("listing.searching")}
                className="h-8 w-8 animate-spin text-asugen-blue"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {productList?.map((productItem, index) => (
                <motion.div
                  key={productItem._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(index * 0.04, 0.28) }}
                >
                  <ShoppingProductTile
                    product={productItem}
                    handleAddtoCart={handleAddtoCart}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

SectionHeading.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

export default ShoppingHome;
