import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { getAllClients } from "@/store/admin/users-slice";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, Share2, ArrowLeft } from "lucide-react";
import OrderCard from "@/components/shopping-view/quick-order";
import ProductImageSlider from "@/components/shopping-view/ProductImageSlider";
import { useToast } from "@/components/ui/use-toast";

function ProductDetailPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();

  // Get current logged-in user
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  // Get All clients (for staff to select from)
  const { clients } = useSelector((state) => state.users);
  const allClients = clients.data || [];

  const { productDetails } = useSelector((state) => state.shopProducts);

  const [currentImage, setCurrentImage] = useState(0);
  const [selectedWilaya, setSelectedWilaya] = useState("");
  const [selectedCommune, setSelectedCommune] = useState("");
  const [deliveryType, setDeliveryType] = useState("");
  const [showBottomButton, setShowBottomButton] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  // Determine if current user is staff
  const isStaff =
    isAuthenticated && (user?.role === "admin" || user?.role === "manager");

  useEffect(() => {
    if (productId) dispatch(fetchProductDetails(productId));
  }, [dispatch, productId]);

  useEffect(() => {
    if (isStaff) {
      dispatch(getAllClients());
    }
  }, [dispatch, isStaff]);

  const handleShare = () => {
    const productLink = `${window.location.origin}/shop/product/${productDetails?._id}`;
    navigator.clipboard
      .writeText(productLink)
      .then(() => {
        toast({
          title: "✅ Lien du produit copié !",
          description: "Vous pouvez maintenant le partager.",
        });
      })
      .catch(() => {
        toast({
          title: "❌ Échec de la copie du lien",
          description: "Veuillez réessayer.",
        });
      });
  };

  const handleBack = () => {
    window.history.back();
  };

  // Scroll detection for bottom button
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;
      setShowBottomButton(scrollTop + windowHeight >= fullHeight - 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // المحتوى محمي
  //pour empêcher le clic droit et la copie du contenu
  useEffect(() => {
    const showProtectedToast = () => {
      toast({
        title: "⚠️ المحتوى محمي",
        description: "لا يمكن نسخ هذا المحتوى",
        duration: 2500,
        className: "text-right font-cairo",
      });
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
      showProtectedToast();
    };

    const handleCopy = (e) => {
      e.preventDefault();
      showProtectedToast();
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopy);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopy);
    };
  }, [toast]);

  if (!productDetails) return null;

  const basePrice =
    productDetails?.salePrice > 0
      ? productDetails.salePrice
      : productDetails.price;

  return (
    <div className="mt-8 pt-20">
      <div className="flex items-center justify-between gap-4 p-4">
        <Button
          variant="default"
          size="icon"
          onClick={handleBack}
          className="shrink-0"
        >
          <ArrowLeft size={18} />
        </Button>
        <Button
          variant="default"
          size="icon"
          onClick={handleShare}
          className="shrink-0"
        >
          <Share2 size={18} />
        </Button>
      </div>
      <div className="select-none grid grid-cols-1 md:grid-cols-2 md:h-screen font-cairo mb-2">
        <ProductImageSlider
          images={productDetails.images || []}
          currentImage={currentImage}
          setCurrentImage={setCurrentImage}
        />

        <div className="overflow-y-auto hide-scrollbar p-4 space-y-4 xl:mx-28">
          <h1 className="text-3xl font-bold text-center">
            {productDetails.title}
          </h1>

          <div className="flex items-center gap-1 justify-center">
            {Array(5)
              .fill(0)
              .map((_, idx) => (
                <Star key={idx} className="text-yellow-500 fill-yellow-500" />
              ))}
          </div>

          <div className="flex items-center gap-4 justify-center">
            {productDetails?.salePrice > 0 && (
              <p className="text-2xl font-bold text-primary">
                {productDetails.salePrice} DA
              </p>
            )}
            <p
              className={`text-2xl font-bold text-black/40 ${productDetails?.salePrice > 0 ? "line-through" : ""}`}
            >
              {productDetails?.price} DA
            </p>
          </div>

          {/* Pass staff info to OrderCard */}
          <OrderCard
            productId={productId}
            basePrice={basePrice}
            quantity={quantity}
            setQuantity={setQuantity}
            selectedWilaya={selectedWilaya}
            setSelectedWilaya={setSelectedWilaya}
            selectedCommune={selectedCommune}
            setSelectedCommune={setSelectedCommune}
            deliveryType={deliveryType}
            setDeliveryType={setDeliveryType}
            isStaff={isStaff}
            sellerId={user?.id}
            clients={allClients}
          />

          {/* Product description */}
          <div dir="rtl">
            <h2 className="font-semibold text-2xl mb-2">معلومات المنتج</h2>
            <div className="space-y-6">
              {productDetails.description?.map((section, index) => {
                // Detect if the section is Arabic
                const isArabic =
                  /[\u0600-\u06FF]/.test(section.title) ||
                  /[\u0600-\u06FF]/.test(section.content);

                const direction = isArabic ? "rtl" : "ltr";
                const textAlign = isArabic ? "text-right" : "text-left";

                return (
                  <div
                    key={index}
                    className="border-b border-black pb-6 last:border-none"
                    dir={direction}
                  >
                    {/* Title */}
                    <h3 className={`font-bold text-2xl mb-3 ${textAlign}`}>
                      {section.title}
                    </h3>

                    {/* Content */}
                    <div
                      className={`space-y-3 text-muted-foreground ${textAlign}`}
                    >
                      {section.content.split("\n").map((line, i) => (
                        <p
                          key={i}
                          className="break-words whitespace-pre-wrap leading-relaxed"
                        >
                          ➖ {line.trim()}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {showBottomButton && (
          <div className="fixed bottom-0 left-0 w-full bg-white shadow-2xl p-3 z-50 border-neutral-950">
            <Button className="w-full h-12 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 text-white font-semibold text-lg">
              <ShoppingCart className="w-5 h-5" /> اطلب الآن
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailPage;
