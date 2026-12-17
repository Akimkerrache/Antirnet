import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
  CommandEmpty,
} from "@/components/ui/command";
import PropTypes from "prop-types";
import {
  Users,
  User,
  Phone,
  MapPin,
  Building2,
  Truck,
  Receipt,
  Wallet,
  ShoppingCart,
  MessageSquare,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { deliveryData } from "@/lib/deliveryData";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createNewOrder } from "@/store/shop/order-slice";
import { useToast } from "@/components/ui/use-toast";
import { Link, useNavigate } from "react-router-dom";
export default function QuickOrder({
  productId,
  basePrice,
  quantity,
  setQuantity,
  selectedWilaya,
  setSelectedWilaya,
  selectedCommune,
  setSelectedCommune,
  deliveryType,
  setDeliveryType,
  isStaff = false,
  sellerId = null,
  clients = [],
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [orderStatus, setOrderStatus] = useState(
    isStaff ? "delivered" : "pending",
  );
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Calculate delivery price based on selected type (as shown in your form)
  const deliveryPrice =
    deliveryType === "home" ? 600 : deliveryType === "office" ? 400 : 0;
  const finalTotal = basePrice * quantity + deliveryPrice;

  // Filter clients for search
  const [searchTerm, setSearchTerm] = useState("");
  const filteredClients = clients.filter(
    (client) =>
      client.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.phone?.includes(searchTerm),
  );

  const handlePlaceQuickOrder = async () => {
    if (
      !fullName ||
      !phone ||
      !selectedWilaya ||
      !selectedCommune ||
      !deliveryType
    ) {
      toast({
        title: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    const orderData = {
      isQuickOrder: true,
      productId,
      fullName,
      phone,
      wilaya: selectedWilaya,
      commune: selectedCommune,
      quantity,
      deliveryType,
      note,
      totalAmount: finalTotal,
      sellerId: isStaff ? sellerId : null,
      orderStatus: isStaff ? orderStatus : "pending",
      clientId: selectedClientId || null,
      paymentStatus: isStaff
        ? orderStatus === "delivered"
          ? "paid"
          : "unpaid"
        : "unpaid",
    };

    dispatch(createNewOrder(orderData)).then((data) => {
      setIsLoading(false);
      if (data?.payload?.success) {
        toast({
          title: "✅ Commande placée avec succès !",
          description: "Nous vous contacterons dans les plus brefs délais.",
        });
        navigate("/shop/listing");
      } else {
        toast({
          title: "❌ Erreur lors de la commande",
          variant: "destructive",
        });
      }
    });
  };
  return (
    <Card className="p-6 space-y-4 shadow-lg" dir="rtl">
      <h2 className="text-3xl font-extrabold text-pink/85 text-center">
        لإكمال الطلب أدخل معلوماتك بشكل صحيح
      </h2>
      <p className="text-base text-center">بعد دقائق من الطلب سنتواصل معك</p>
      <div className="space-y-3 text-pink/85">
        {/* Nom complet */}
        <div className="flex flex-col gap-2">
          <Label className="text-right">
            الاسم الكامل <span className="text-red/85">*</span>
          </Label>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all duration-300">
            <div className="bg-gray-100 px-3 py-3 flex items-center justify-center border-l">
              <User className="w-5 h-5 text-red/85" />
            </div>
            <Input
              placeholder="ادخل اسمك الكامل"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="flex-1 border-0 focus:ring-0 focus-visible:ring-0 focus:outline-none text-right bg-transparent text-gray-500"
            />
          </div>
        </div>

        {/* Téléphone */}
        <div className="flex flex-col gap-2">
          <Label className="text-right">
            رقم الهاتف <span className="text-red/85">*</span>
          </Label>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all duration-300">
            <div className="bg-gray-100 px-3 py-3 flex items-center justify-center border-l">
              <Phone className="w-5 h-5 text-red/85" />
            </div>
            <Input
              placeholder="ادخل رقم هاتفك"
              value={phone}
              type="number"
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1 border-0 focus:ring-0 focus-visible:ring-0 focus:outline-none text-right bg-transparent text-gray-500"
            />
          </div>
        </div>

        {/* Quantité */}
        <div className="flex flex-col gap-2">
          <Label className="text-right">
            الكمية <span className="text-red/85">*</span>
          </Label>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all duration-300">
            <div className="bg-gray-100 px-3 py-3 flex items-center justify-center border-l">
              <ShoppingCart className="w-5 h-5 text-red/85" />
            </div>
            <Input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="flex-1 border-0 focus:ring-0 focus-visible:ring-0 focus:outline-none text-right bg-transparent text-gray-500 px-3 py-2"
            />
          </div>
        </div>
        {/* Wilaya */}
        <div className="flex flex-col gap-2">
          <Label className="text-right">
            الولاية <span className="text-red/85">*</span>
          </Label>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all duration-300">
            <div className="bg-gray-100 px-3 py-5 flex items-center justify-center border-l">
              <MapPin className="w-5 h-5 text-red/85 " />
            </div>
            <select
              value={selectedWilaya}
              onChange={(e) => {
                setSelectedWilaya(e.target.value);
                setSelectedCommune("");
                setDeliveryType("");
              }}
              className="flex-1 border-0 focus:outline-none text-right bg-transparent px-3 py-3 text-gray-500"
            >
              <option value="">اختر الولاية</option>
              {Object.keys(deliveryData).map((wilaya) => (
                <option key={wilaya} value={wilaya}>
                  {wilaya}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Commune */}
        <div className="flex flex-col gap-2">
          <Label className="text-right">
            البلدية <span className="text-red/85">*</span>
          </Label>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all duration-300">
            <div className="bg-gray-100 px-3 py-5 flex items-center justify-center border-l">
              <Building2 className="w-5 h-5 text-red/85" />
            </div>
            <select
              value={selectedCommune}
              onChange={(e) => setSelectedCommune(e.target.value)}
              className="flex-1 border-0 focus:outline-none text-right bg-transparent px-3 py-3 text-gray-500"
            >
              {!selectedWilaya && <option>اختر البلدية </option>}
              {selectedWilaya &&
                deliveryData[selectedWilaya].communes.map((commune) => (
                  <option key={commune} value={commune}>
                    {commune}
                  </option>
                ))}
            </select>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label className="text-right">ملاحظات إضافية (اختياري)</Label>
          <div className="flex items-start border border-gray-200 rounded-lg overflow-hidden focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100">
            <div className="bg-gray-100 px-3 py-3 flex items-center justify-center border-l">
              <MessageSquare className="w-5 h-5 text-red/85" />
            </div>
            <Textarea
              placeholder="أي ملاحظات أو تعليمات إضافية..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="flex-1 border-0 focus:ring-0 text-right bg-transparent text-gray-500 min-h-[100px]"
            />
          </div>
        </div>

        {/* Delivery */}
        {selectedWilaya && (
          <div className="flex flex-col gap-3 mt-3 border border-gray-200 rounded-lg p-3 shadow">
            <Label className="text-right flex items-center gap-2 text-gray-500">
              <Truck className="w-5 h-5 text-sky-600" /> طريقة التوصيل
            </Label>
            <div className="flex flex-col">
              <label className="flex items-center justify-between border-t py-2 cursor-pointer hover:border-sky-500 transition">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="delivery"
                    value="home"
                    checked={deliveryType === "home"}
                    onChange={() => setDeliveryType("home")}
                    className="m-0"
                  />
                  <span className="text-gray-500">توصيل إلى المنزل</span>
                </div>
                <span className="text-gray-500 font-bold">
                  {/* {deliveryData[selectedWilaya].homePrice} دج */}
                  600 دج
                </span>
              </label>
              <label className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="delivery"
                    value="office"
                    checked={deliveryType === "office"}
                    onChange={() => setDeliveryType("office")}
                    className="m-0"
                  />
                  <span className="text-gray-500">توصيل إلى المكتب</span>
                </div>
                <span className="text-gray-500 font-bold">
                  {/* {deliveryData[selectedWilaya].officePrice} دج */}
                  400 دج
                </span>
              </label>
              {isStaff && (
                <label className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="delivery"
                      value="free"
                      checked={deliveryType === "free"}
                      onChange={() => setDeliveryType("free")}
                      className="m-0"
                    />
                    <span className="text-gray-500">توصيل مجاني</span>
                  </div>
                  <span className="text-gray-500 font-bold">00 دج</span>
                </label>
              )}
            </div>
          </div>
        )}

        {isStaff && (
          <div className="space-y-2">
            <Label className="text-right flex items-center gap-2">
              <Users className="w-4 h-4" /> Client
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  {selectedClientId
                    ? clients.find((c) => c._id === selectedClientId)
                        ?.userName || "Client sélectionné"
                    : "Sélectionner un client existant"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput
                    placeholder="Rechercher un client..."
                    value={searchTerm}
                    onValueChange={setSearchTerm}
                  />
                  <CommandList>
                    <CommandEmpty>Aucun client trouvé.</CommandEmpty>
                    {filteredClients.map((client) => (
                      <CommandItem
                        key={client._id}
                        onSelect={() => {
                          setSelectedClientId(client._id);
                          setFullName(client.userName || "");
                          setPhone(client.phone || "");
                        }}
                      >
                        {client.userName} • {client.phone || client.email}
                      </CommandItem>
                    ))}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            <p className="text-xs text-muted-foreground text-right">
              Ou{" "}
              <Link
                to="/auth/register"
                target="_blank"
                className="text-blue-500 hover:underline"
              >
                créer un nouveau client
              </Link>
            </p>
          </div>
        )}

        {isStaff && (
          <div className="flex flex-col gap-2">
            <Label className="text-right">Statut de la commande</Label>
            <Select value={orderStatus} onValueChange={setOrderStatus}>
              <SelectTrigger className="text-right">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="processing">
                  En cours de traitement
                </SelectItem>
                <SelectItem value="delivered">Livré</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Total */}
        <div className="bg-gray-100 rounded-lg p-4 mt-4 space-y-4 border border-gray-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              <Receipt className="w-5 h-5 text-red/85" />{" "}
              <span>المجموع الفرعي</span>
            </div>
            <span className="font-bold text-gray-800">
              {basePrice * quantity} دج
            </span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              <Truck className="w-5 h-5 text-red/85" /> <span>سعر التوصيل</span>
            </div>
            <span className="font-bold text-gray-800">
              {deliveryType ? `${deliveryPrice} دج` : "--"}
            </span>
          </div>
          <div className="border-t pt-4 border-black flex justify-between items-center">
            <div className="flex items-center gap-2 text-lg font-bold text-gray-500">
              <Wallet className="w-5 h-5" /> <span>المجموع</span>
            </div>
            <span className="text-lg font-extrabold text-sky-600">
              {finalTotal} دج
            </span>
          </div>
        </div>
      </div>
      <Button
        onClick={handlePlaceQuickOrder}
        disabled={isLoading}
        className="w-full h-16 rounded-xl bg-gradient-to-r from-red/30 to-pink/55 text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:from-sky-300 hover:to-sky-500 hover:scale-[1.02] hover:shadow-xl flex items-center justify-center gap-2"
      >
        {isLoading ? (
          "جاري معالجة الطلب..."
        ) : (
          <>
            <ShoppingCart className="w-5 h-5" /> Commandez 🚚 اطلب الآن
          </>
        )}
      </Button>
    </Card>
  );
}

QuickOrder.propTypes = {
  productId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  basePrice: PropTypes.number.isRequired,
  deliveryPrice: PropTypes.number,
  finalPrice: PropTypes.number,
  quantity: PropTypes.number.isRequired,
  setQuantity: PropTypes.func.isRequired,
  selectedWilaya: PropTypes.string,
  setSelectedWilaya: PropTypes.func.isRequired,
  selectedCommune: PropTypes.string,
  setSelectedCommune: PropTypes.func.isRequired,
  deliveryType: PropTypes.string,
  setDeliveryType: PropTypes.func.isRequired,
  isStaff: PropTypes.bool,
  sellerId: PropTypes.string,
  clients: PropTypes.array,
};
