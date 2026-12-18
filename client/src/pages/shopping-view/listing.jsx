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
import { ArrowUpDownIcon, Filter, LoaderCircle, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchAllCategories } from "@/store/admin/category-slice";
import emptySearch from "@/assets/task-searching.png";
import { Input } from "@/components/ui/input";
import PageLoader from "@/components/common/page-loader";
import {
  getSearchResults,
  resetSearchResults,
} from "@/store/shop/search-slice";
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
  const { productList, isFilteredProductsLoading } = useSelector(
    (state) => state.shopProducts,
  );
  const {
    searchResults,
    isLoading: isSearching,
    hasError: searchError,
  } = useSelector((state) => state.shopSearch);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { categoryList, isLoading: isCategoriesLoading } = useSelector(
    (state) => state.adminCategory,
  );
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isSearchDebouncing, setIsSearchDebouncing] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();
  const { t } = useTranslation();
  const normalizedKeyword = keyword.trim();

  const displayedProducts = useMemo(() => {
    if (!normalizedKeyword) return productList || [];

    const filteredResults = searchResults.filter((product) => {
      if (!filters.category?.length) return true;
      const productCategory = product.category?._id ?? product.category;

      return filters.category.includes(productCategory);
    });

    return [...filteredResults].sort((first, second) => {
      switch (sort) {
        case "price-hightolow":
          return (second.price || 0) - (first.price || 0);
        case "title-atoz":
          return (first.title || "").localeCompare(second.title || "");
        case "title-ztoa":
          return (second.title || "").localeCompare(first.title || "");
        case "price-lowtohigh":
        default:
          return (first.price || 0) - (second.price || 0);
      }
    });
  }, [filters.category, normalizedKeyword, productList, searchResults, sort]);

  // const categorySearchParam = searchParams.get("category");

  function handleSort(value) {
    setSort(value);
  }
  //kila
  function handleFilter(section, option) {
    const selectedOptions = filters[section] || [];
    const updatedOptions = selectedOptions.includes(option)
      ? selectedOptions.filter((item) => item !== option)
      : [...selectedOptions, option];
    const newFilters = { ...filters };

    if (updatedOptions.length) {
      newFilters[section] = updatedOptions;
    } else {
      delete newFilters[section];
    }

    setFilters(newFilters);
    sessionStorage.setItem("filters", JSON.stringify(newFilters));
    setSearchParams(new URLSearchParams(createSearchParamsHelper(newFilters)), {
      replace: true,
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
    if (filters !== null && sort !== null)
      dispatch(
        fetchAllFilteredProducts({ filterParams: filters, sortParams: sort }),
      );
  }, [dispatch, sort, filters]);

  useEffect(() => {
    if (!normalizedKeyword) {
      setIsSearchDebouncing(false);
      dispatch(resetSearchResults());
      return undefined;
    }

    setIsSearchDebouncing(true);
    dispatch(resetSearchResults());
    const timer = window.setTimeout(() => {
      dispatch(
        getSearchResults({
          keyword: normalizedKeyword,
          categories: filters.category || [],
        }),
      );
      setIsSearchDebouncing(false);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [dispatch, filters.category, normalizedKeyword]);

  function handleSearchChange(event) {
    const nextKeyword = event.target.value;
    setKeyword(nextKeyword);
    if (nextKeyword.trim() !== normalizedKeyword) {
      setIsSearchDebouncing(Boolean(nextKeyword.trim()));
      dispatch(resetSearchResults());
    }
  }

  return (
    <>
    {(isFilteredProductsLoading || isCategoriesLoading) && <PageLoader />}
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 px-4 md:px-6 pt-28">
      <aside className="hidden md:block">
        <ProductFilter
          filters={filters}
          handleFilter={handleFilter}
          categories={categoryList}
        />
      </aside>
      <div className="bg-background w-full rounded-lg shadow-sm">
        <div className="flex flex-wrap items-center gap-4 border-b p-4">
          <h2 className="text-lg font-extrabold whitespace-nowrap">
            {t("listing.allProducts")}
          </h2>
          <div className="relative mx-auto min-w-[min(100%,16rem)] max-w-xl flex-1">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              value={keyword}
              maxLength={100}
              onChange={handleSearchChange}
              placeholder={t("listing.searchPlaceholder")}
              aria-label={t("listing.search")}
              className="h-11 rounded-xl border-border/70 bg-muted/40 ps-10 pe-10 focus-visible:bg-background"
            />
            {normalizedKeyword && (isSearching || isSearchDebouncing) && (
              <LoaderCircle
                className="absolute end-10 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-asugen-blue"
                aria-label={t("listing.searching")}
              />
            )}
            {keyword && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => {
                  setKeyword("");
                  setIsSearchDebouncing(false);
                  dispatch(resetSearchResults());
                }}
                className="absolute end-1 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full text-muted-foreground"
                aria-label={t("listing.clearSearch")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="ms-auto flex items-center gap-3">
            <span className="text-muted-foreground">
              {t("listing.products", { count: displayedProducts.length })}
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
            <div className="md:hidden">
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
                  className="w-[300px] overflow-y-auto bg-white/80 backdrop-blur-sm sm:w-[400px]"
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
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 bg-muted/30">
          <AnimatePresence>
            {searchError && normalizedKeyword && (
              <div className="col-span-full py-10 text-center font-semibold text-destructive">
                {t("listing.searchError")}
              </div>
            )}
            {(isSearching || isSearchDebouncing) && normalizedKeyword && (
              <div className="col-span-full flex items-center justify-center gap-2 py-10 text-muted-foreground">
                <LoaderCircle className="h-5 w-5 animate-spin" />
                {t("listing.searching")}
              </div>
            )}
            {!isSearching &&
              !isSearchDebouncing &&
              !searchError &&
              displayedProducts.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-10">
                  <img
                    src={emptySearch}
                    alt={t("listing.noImageAlt")}
                    className="mb-4 h-40 w-40 object-contain opacity-80"
                  />
                  <p className="font-semibold text-gray-500">
                    {normalizedKeyword
                      ? t("listing.searchEmpty")
                      : t("listing.empty")}
                  </p>
                </div>
              )}
            {displayedProducts.map((productItem) => (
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
    </>
  );
}

export default ShoppingListing;
