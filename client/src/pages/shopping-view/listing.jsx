import ProductFilter from "@/components/shopping-view/filter";

import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { sortOptions } from "@/config";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchAllFilteredProducts } from "@/store/shop/products-slice";
import { ArrowUpDownIcon, Filter } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchAllCategories } from "@/store/admin/category-slice";
import emptySearch from "@/assets/task-searching.png";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function createSearchParamsHelper(filterParams) {
  const queryParams = [];

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(",");

      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
    }
  }
  // console.log(queryParams, "queryParams");
  return queryParams.join("&");
}

function ShoppingListing() {
  const dispatch = useDispatch();
  const { productList } = useSelector((state) => state.shopProducts);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { categoryList } = useSelector((state) => state.adminCategory);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();
  const { t } = useTranslation();

  // const categorySearchParam = searchParams.get("category");

  function handleSort(value) {
    setSort(value);
  }
  //kila
  function handleFilter(section, option) {
    setFilters((prevFilters) => {
      const newFilters = { ...prevFilters };

      if (!newFilters[section]) {
        newFilters[section] = [option];
      } else {
        if (newFilters[section].includes(option)) {
          newFilters[section] = newFilters[section].filter(
            (item) => item !== option,
          );
        } else {
          newFilters[section] = [...newFilters[section], option];
        }
      }

      sessionStorage.setItem("filters", JSON.stringify(newFilters));

      return newFilters;
    });
  }

  function handleAddtoCart(getCurrentProductId, getTotalStock) {
    // console.log(cartItems);
    let getCartItems = cartItems.items || [];

    if (getCartItems.length) {
      const indexOfCurrentItem = getCartItems.findIndex(
        (item) => item.productId === getCurrentProductId,
      );
      if (indexOfCurrentItem > -1) {
        const getQuantity = getCartItems[indexOfCurrentItem].quantity;
        if (getQuantity + 1 > getTotalStock) {
          toast({
            title: `Only ${getQuantity} quantity can be added for this item`,
            variant: "destructive",
          });

          return;
        }
      }
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      }),
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Product is added to cart",
        });
      }
    });
  }

  useEffect(() => {
    dispatch(fetchAllCategories());
  }, [dispatch]);

  useEffect(() => {
    const categorySearchParam = searchParams.get("category");

    if (categorySearchParam) {
      const newFilters = {
        category: categorySearchParam.split(","),
      };

      setFilters(newFilters);
      sessionStorage.setItem("filters", JSON.stringify(newFilters));
    } else {
      setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
    }

    setSort("price-lowtohigh");
  }, [searchParams]);

  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const createQueryString = createSearchParamsHelper(filters);

      setSearchParams(new URLSearchParams(createQueryString));
    }
  }, [filters, setSearchParams]);

  useEffect(() => {
    if (filters !== null && sort !== null)
      dispatch(
        fetchAllFilteredProducts({ filterParams: filters, sortParams: sort }),
      );
  }, [dispatch, sort, filters]);

  //  console.log(productList, "productListproductListproductList");

  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 p-4 md:p-6">
      <aside className="hidden md:block">
        <ProductFilter
          filters={filters}
          handleFilter={handleFilter}
          categories={categoryList}
        />
      </aside>
      <div className="md:hidden flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">{t("listing.allProducts")}</h2>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              {t("listing.filters")}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-[300px] sm:w-[400px] overflow-y-auto bg-white/80 backdrop-blur-sm"
          >
            <SheetHeader className="border-b pb-4">
              <SheetTitle className="text-left">
                {t("listing.filters")}
              </SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <ProductFilter
                filters={filters}
                handleFilter={handleFilter}
                categories={categoryList}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="bg-background w-full rounded-lg shadow-sm">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-extrabold">{t("listing.allProducts")}</h2>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">
              {t("listing.products", { count: productList?.length || 0 })}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span>{t("listing.sort")}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      value={sortItem.id}
                      key={sortItem.id}
                    >
                      {t(`listing.sortOptions.${sortItem.id}`)}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 bg-muted/30">
          <AnimatePresence>
            {productList && productList.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-10">
                <img
                  src={emptySearch}
                  alt={t("listing.noImageAlt")}
                  className="w-40 h-40 object-contain mb-4 opacity-80"
                />
                <p className="text-gray-500 font-semibold">
                  {t("listing.empty")}
                </p>
              </div>
            )}
            {productList &&
              productList.length > 0 &&
              productList.map((productItem) => (
                <motion.div
                  key={productItem._id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    type: "spring",
                    damping: 20,
                    stiffness: 50,
                    mass: 0.5,
                  }}
                >
                  <ShoppingProductTile
                    product={productItem}
                    handleAddtoCart={handleAddtoCart}
                  />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default ShoppingListing;
