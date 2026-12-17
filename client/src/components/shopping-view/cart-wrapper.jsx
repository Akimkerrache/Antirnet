import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import UserCartItemsContent from "./cart-items-content";
import { useTranslation } from "react-i18next";

function UserCartWrapper({ cartItems, setOpenCartSheet }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0,
        )
      : 0;

  return (
    <SheetContent className="glass-panel sm:max-w-md">
      <SheetHeader>
        <SheetTitle className="gradient-heading text-2xl font-black">
          {t("cart.title")}
        </SheetTitle>
      </SheetHeader>
      <div className="mt-8 space-y-4">
        {cartItems && cartItems.length > 0
          ? cartItems.map((item) => (
              <UserCartItemsContent key={item.productId} cartItem={item} />
            ))
          : null}
      </div>
      <div className="mt-8 space-y-4">
        <div className="flex justify-between">
          <span className="font-bold">{t("cart.total")}</span>
          <span className="font-bold">{totalCartAmount} DZD</span>
        </div>
      </div>
      <Button
        onClick={() => {
          navigate("/shop/checkout");
          setOpenCartSheet(false);
        }}
        className="mt-6 w-full border-0 bg-asugen-orange font-black text-white hover:bg-asugen-orange/90"
      >
        {t("cart.checkout")}
      </Button>
    </SheetContent>
  );
}

UserCartWrapper.propTypes = {
  cartItems: PropTypes.array.isRequired,
  setOpenCartSheet: PropTypes.func.isRequired,
};

export default UserCartWrapper;
