import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import {
  getSearchResults,
  resetSearchResults,
} from "@/store/shop/search-slice";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

function SearchProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const dispatch = useDispatch();
  const { searchResults } = useSelector((state) => state.shopSearch);
  const { user } = useSelector((state) => state.auth);
  const { toast } = useToast();
  const { t } = useTranslation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const normalizedKeyword = keyword.trim();
      setSearchParams(
        normalizedKeyword ? new URLSearchParams({ keyword: normalizedKeyword }) : {},
      );
      if (normalizedKeyword.length >= 3) {
        dispatch(getSearchResults(normalizedKeyword));
      } else {
        dispatch(resetSearchResults());
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [dispatch, keyword, setSearchParams]);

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

  return (
    <div className="mx-auto min-h-[60vh] max-w-7xl px-4 py-10 sm:px-6">
      <div className="glass-panel mx-auto mb-12 flex max-w-2xl items-center gap-3 rounded-2xl p-3">
        <Search className="ms-2 h-5 w-5 shrink-0 text-asugen-blue" />
        <Input
          value={keyword}
          maxLength={100}
          name="keyword"
          onChange={(event) => setKeyword(event.target.value)}
          className="h-12 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          placeholder={t("search.placeholder")}
        />
      </div>
      <h1 className="gradient-heading mb-8 text-3xl font-black">
        {t("search.title")}
      </h1>
      {!searchResults.length && keyword.trim().length >= 3 && (
        <div className="glass-card p-10 text-center text-lg font-bold text-muted-foreground">
          {t("search.empty")}
        </div>
      )}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {searchResults.map((item) => (
          <ShoppingProductTile
            key={item._id}
            handleAddtoCart={handleAddtoCart}
            product={item}
          />
        ))}
      </div>
    </div>
  );
}

export default SearchProducts;
