import { useState } from "react";
import PropTypes from "prop-types";
import CommonForm from "../common/form";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { useDispatch } from "react-redux";
import {
  getAllOrdersForAdmin,
  getOrderDetailsForAdmin,
  updateOrderStatuses,
} from "@/store/admin/order-slice";
import { useToast } from "../ui/use-toast";
import { Button } from "../ui/button";
import { Copy } from "lucide-react";

const initialFormData = {
  orderStatus: "",
  paymentStatus: "",
  followUpCall: "",
  followUpNote: "",
};

function ManagerOrderDetailsView({ orderDetails }) {
  const [formData, setFormData] = useState(initialFormData);
  const dispatch = useDispatch();
  const { toast } = useToast();

  function handleUpdateStatus(event) {
    event.preventDefault();

    // FIXED: Use the current orderDetails value as a fallback if formData is empty
    const orderStatus = formData.orderStatus || orderDetails?.orderStatus;
    const paymentStatus = formData.paymentStatus || orderDetails?.paymentStatus;
    const followUpCalls =
      formData.followUpCall || orderDetails?.followUp?.calls || "";
    const followUpNotes =
      formData.followUpNote || orderDetails?.followUp?.notes || "";

    const followUp = {
      calls: followUpCalls,
      notes: followUpNotes,
    };

    dispatch(
      updateOrderStatuses({
        id: orderDetails?._id,
        orderStatus,
        paymentStatus,
        followUp,
      }),
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(getOrderDetailsForAdmin(orderDetails?._id));
        dispatch(getAllOrdersForAdmin());
        setFormData(initialFormData); // Clear form after success
        toast({
          title: data?.payload?.message || "Mis à jour avec succès",
        });
      }
    });
  }

  const handleCopyOrderId = () => {
    if (orderDetails?._id) {
      navigator.clipboard
        .writeText(orderDetails._id)
        .then(() => {
          toast({
            title: "✅ ID de commande copié !",
            description: "Vous pouvez maintenant le partager.",
          });
        })
        .catch(() => {
          toast({
            title: "❌ Échec de la copie de l'ID",
            description: "Veuillez réessayer.",
          });
        });
    }
  };

  // console.log("Order details ", orderDetails);

  return (
    <DialogContent className="sm:max-w-[600px] w-[95%] max-h-[90vh] overflow-y-auto rounded-lg">
      <div className="grid gap-6">
        <div className="grid gap-2">
          <div className="flex mt-6 items-center justify-between">
            <p className="font-medium">ID</p>
            <div className="flex items-center gap-2">
              <Label>{orderDetails?._id}</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyOrderId}
                className="ml-2"
              >
                <Copy size={16} />
              </Button>
            </div>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Date de commande</p>
            <Label>{orderDetails?.orderDate.split("T")[0]}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Prix de la commande</p>
            <Label>{orderDetails?.totalAmount}DZD</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Type de livraison</p>
            <Label>
              {orderDetails?.deliveryType === "home"
                ? "À domicile"
                : orderDetails?.deliveryType === "office"
                  ? "Au bureau"
                  : "Gratuite"}
            </Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Méthode de paiement</p>
            <Label>{orderDetails?.paymentMethod}</Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Statut de Appels</p>
            <Label>
              <Badge>{orderDetails?.followUp?.calls}</Badge>
            </Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Statut de Notes</p>
            <Label>
              <Badge>{orderDetails?.followUp?.notes}</Badge>
            </Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Statut du paiement</p>
            <Label>
              <Badge>
                {orderDetails?.paymentStatus === "paid" ? "Payé" : "Non payé"}
              </Badge>
            </Label>
          </div>
          <div className="flex mt-2 items-center justify-between">
            <p className="font-medium">Statut de la commande</p>
            <Label>
              <Badge>
                {orderDetails?.orderStatus === "pending"
                  ? "En attente"
                  : orderDetails?.orderStatus === "inProcess"
                    ? "En cours"
                    : orderDetails?.orderStatus === "inShipping"
                      ? "En livraison"
                      : orderDetails?.orderStatus === "rejected"
                        ? "Rejetée"
                        : orderDetails?.orderStatus}
              </Badge>
            </Label>
          </div>
        </div>
        <Separator />
        <div className="grid gap-4">
          <div className="grid gap-2">
            <div className="font-medium">Détails de la commande</div>
            <ul className="grid gap-3">
              {orderDetails?.cartItems && orderDetails?.cartItems.length > 0
                ? orderDetails?.cartItems.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span>Title: {item?.title}</span>
                      <span>Quantity: {item?.quantity}</span>
                      <span>Price: {item?.price} DZD</span>
                    </li>
                  ))
                : null}
            </ul>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <div className="font-medium">Informations d&apos;expédition</div>
            <div className="grid gap-0.5 text-muted-foreground">
              <span>Nom: {orderDetails?.addressInfo?.fullName}</span>
              <span>Wilaya: {orderDetails?.addressInfo?.wilaya}</span>
              <span>Commune: {orderDetails?.addressInfo?.commune}</span>
              <span>Adresse: {orderDetails?.addressInfo?.address}</span>
              <span>Code postal: {orderDetails?.addressInfo?.postalCode}</span>
              <span>Téléphone: {orderDetails?.addressInfo?.phone}</span>
              <span>Notes: {orderDetails?.addressInfo?.note}</span>
            </div>
          </div>
        </div>

        <div>
          <CommonForm
            formControls={[
              {
                label: "Type d'appel de suivi",
                name: "followUpCall",
                componentType: "select",
                options: [
                  { id: "Non contacté", label: "Non contacté" },
                  { id: "Premier appel", label: "Premier appel" },
                  { id: "Deuxième appel", label: "Deuxième appel" },
                  { id: "Troisième appel", label: "Troisième appel" },
                  { id: "Appel de suivi", label: "Appel de suivi" },
                ],
              },
              {
                label: "Notes de suivi",
                name: "followUpNote",
                componentType: "select",
                options: [
                  {
                    id: "A contacter maintenant",
                    label: "A contacter maintenant",
                  },
                  { id: "N'as pas répondu", label: "N'a pas répondu" },
                  {
                    id: "Répondu et confirmé",
                    label: "Répondu et confirmé",
                  },
                  {
                    id: "Répondu et refusé",
                    label: "Répondu et refusé",
                  },
                  {
                    id: "A demandé plus d'infos",
                    label: "A demandé plus d'infos",
                  },
                  {
                    id: "Rappellera plus tard",
                    label: "Rappellera plus tard",
                  },
                  {
                    id: "Livraison confirmée",
                    label: "Livraison confirmée",
                  },
                ],
              },
              {
                label: "Statut de la commande",
                name: "orderStatus",
                componentType: "select",
                options: [
                  { id: "pending", label: "En attente" },
                  { id: "inProcess", label: "En cours" },
                  { id: "inShipping", label: "En livraison" },
                  { id: "delivered", label: "Livré" },
                  { id: "rejected", label: "Rejetée" },
                ],
              },
              {
                label: "Statut du paiement",
                name: "paymentStatus",
                componentType: "select",
                options: [
                  { id: "paid", label: "Payé" },
                  { id: "unpaid", label: "Non payé" },
                ],
              },
            ]}
            formData={formData}
            setFormData={setFormData}
            buttonText={"Update Statuses"}
            onSubmit={handleUpdateStatus}
          />
        </div>
      </div>
    </DialogContent>
  );
}

ManagerOrderDetailsView.propTypes = {
  orderDetails: PropTypes.shape({
    _id: PropTypes.string,
    orderDate: PropTypes.string,
    totalAmount: PropTypes.number,
    deliveryType: PropTypes.string,
    paymentMethod: PropTypes.string,
    paymentStatus: PropTypes.string,
    orderStatus: PropTypes.string,
    cartItems: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        quantity: PropTypes.number,
        price: PropTypes.number,
      }),
    ),
    addressInfo: PropTypes.shape({
      fullName: PropTypes.string,
      address: PropTypes.string,
      wilaya: PropTypes.string,
      commune: PropTypes.string,
      postalCode: PropTypes.string,
      phone: PropTypes.string,
      note: PropTypes.string,
    }),
    followUp: PropTypes.shape({
      calls: PropTypes.array,
      notes: PropTypes.array,
    }),
  }),
};

export default ManagerOrderDetailsView;
