import Address from "@/components/shopping-view/address";
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createNewOrder } from "@/store/shop/order-slice";
import { useNavigate } from "react-router-dom";
import { clearCartFromDB } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";

function ShoppingCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPaymentCODStart, setIsPaymentCODStart] = useState(false);
  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();
  const totalCartAmount =
    cartItems && cartItems.items && cartItems.items.length > 0
      ? cartItems.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0,
        )
      : 0;

  function handleInitiateCODPayment() {
    if (cartItems?.items?.length === 0) {
      toast({
        title: "Your cart is empty. Please add items to proceed",
        variant: "destructive",
      });
      return;
    }
    if (!currentSelectedAddress) {
      toast({
        title: "Please select an address to proceed.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);

    const orderData = {
      clientId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map((singleCartItem) => ({
        productId: singleCartItem?.productId,
        title: singleCartItem?.title,
        image: singleCartItem?.image,
        price:
          singleCartItem?.salePrice > 0
            ? singleCartItem?.salePrice
            : singleCartItem?.price,
        quantity: singleCartItem?.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        postalCode: currentSelectedAddress?.postalCode,
        phone: currentSelectedAddress?.phone,
        note: currentSelectedAddress?.note,
      },
      orderStatus: "pending",
      paymentMethod: "COD",
      paymentStatus: "unpaid",
      totalAmount: totalCartAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: "",
      payerId: "",
    };

    setIsPaymentCODStart(true);

    dispatch(createNewOrder(orderData)).then((data) => {
      setIsLoading(false);
      if (data?.payload?.success) {
        toast({
          title: "✅ تمت الطلب بنجاح!",
          description: "سنتواصل معك قريباً",
        });

        setIsPaymentCODStart(false);
        // console.log(user?.id, "user id for clear cart");
        dispatch(clearCartFromDB(user?.id)).then(() => {
          navigate("/");
        });
      } else {
        toast({
          title: "❌ فشل في إتمام الطلب",
          variant: "destructive",
        });
        setIsPaymentCODStart(false);
      }
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-0 md:px-5 py-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5">
        <Address
          selectedId={currentSelectedAddress}
          setCurrentSelectedAddress={setCurrentSelectedAddress}
        />
        <div className="flex flex-col gap-4">
          {cartItems && cartItems.items && cartItems.items.length > 0
            ? cartItems.items.map((item) => (
                <UserCartItemsContent key={item.productId} cartItem={item} />
              ))
            : null}
          <div className="mt-8 space-y-4">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">{totalCartAmount} DZD</span>
            </div>
          </div>

          <div className="mt-8 w-full gap-2 flex flex-col ">
            {!currentSelectedAddress && (
              <p className="text-center text-sm text-muted-foreground">
                ‼️ Veillez sélectionner une adresse pour continuer. <br />{" "}
                الرجاء اختيار عنوان للتواصل
              </p>
            )}
            <Button
              onClick={handleInitiateCODPayment}
              disabled={
                isLoading ||
                !currentSelectedAddress ||
                !cartItems?.items?.length
              }
              className="w-full h-16  rounded-2xl bg-gradient-to-r from-red/30 to-pink/55 text-white font-semibold text-xl shadow-lg transition-all hover:from-sky-400 hover:to-sky-600 hover:scale-[1.02]"
            >
              {isLoading ? "جاري معالجة الطلب..." : <>Commandez 🚚 اطلب الآن</>}
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-4">
              الدفع عند الاستلام (COD)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;
