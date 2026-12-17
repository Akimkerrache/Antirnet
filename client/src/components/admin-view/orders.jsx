import { useEffect, useState, useMemo } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Dialog } from "../ui/dialog";
import AdminOrderDetailsView from "./order-details";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllOrdersForAdmin,
  getOrderDetailsForAdmin,
  resetOrderDetails,
} from "@/store/admin/order-slice";
import { Badge } from "../ui/badge";
import DataTable from "@/components/common/DataTable";

function AdminOrdersView() {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const { orderList, orderDetails } = useSelector((state) => state.adminOrder);

  const dispatch = useDispatch();

  function handleFetchOrderDetails(id) {
    dispatch(getOrderDetailsForAdmin(id));
  }

  useEffect(() => {
    dispatch(getAllOrdersForAdmin());
  }, [dispatch]);

  useEffect(() => {
    if (orderDetails !== null) setOpenDetailsDialog(true);
  }, [orderDetails]);

  // 🔥 Status formatters
  const formatOrderStatus = (status) => {
    switch (status) {
      case "pending":
        return "En attente";
      case "inProcess":
        return "En cours";
      case "inShipping":
        return "En livraison";
      case "delivered":
        return "Livré";
      case "rejected":
        return "Rejetée";
      default:
        return status;
    }
  };

  const formatPaymentStatus = (status) => {
    return status === "paid"
      ? "Payé"
      : status === "unpaid"
        ? "Non payé"
        : status;
  };

  // 🔥 Columns (used for BOTH desktop + mobile cards)
  const columns = useMemo(
    () => [
      {
        key: "id",
        header: "ID",
        render: (order) => order?._id.slice(-6),
      },
      {
        key: "date",
        header: "Date",
        render: (order) => order?.orderDate.split("T")[0],
      },
      {
        key: "orderStatus",
        header: "Commande",
        render: (order) => (
          <Badge variant="secondary">
            {formatOrderStatus(order.orderStatus)}
          </Badge>
        ),
      },
      {
        key: "paymentStatus",
        header: "Paiement",
        render: (order) => (
          <Badge
            className={`py-1 px-3 ${
              order?.paymentStatus === "paid"
                ? "bg-green text-slate-800"
                : order?.paymentStatus === "unpaid"
                  ? "bg-pink text-white"
                  : "bg-black text-white"
            }`}
          >
            {formatPaymentStatus(order.paymentStatus)}
          </Badge>
        ),
      },
      {
        key: "amount",
        header: "Montant",
        render: (order) => `${order?.totalAmount} DZD`,
      },
      {
        key: "actions",
        header: "Actions",
        render: (order) => (
          <Dialog
            open={openDetailsDialog}
            onOpenChange={() => {
              setOpenDetailsDialog(false);
              dispatch(resetOrderDetails());
            }}
          >
            <Button
              size="sm"
              onClick={() => handleFetchOrderDetails(order._id)}
            >
              Détails
            </Button>

            <AdminOrderDetailsView orderDetails={orderDetails} />
          </Dialog>
        ),
      },
    ],
    [orderDetails],
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Toutes les commandes</CardTitle>
      </CardHeader>

      <CardContent>
        <DataTable
          data={orderList || []}
          columns={columns}
          searchPlaceholder="Rechercher par ID..."
          filterKey="_id"
          itemsPerPage={6}
        />
      </CardContent>
    </Card>
  );
}

export default AdminOrdersView;
