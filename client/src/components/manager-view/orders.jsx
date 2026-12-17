import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOrderDetailsForAdmin,
  resetOrderDetails,
} from "@/store/admin/order-slice";
import { getOrdersForManager } from "@/store/manager-slice";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import ManagerOrderDetailsView from "./order-details";
import { Dialog } from "../ui/dialog";
import DataTable from "@/components/common/DataTable";

function ManagerOrdersView() {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const { orderDetails } = useSelector((state) => state.adminOrder);
  const { orders, isLoading } = useSelector((state) => state.manager) || {};

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getOrdersForManager());
  }, [dispatch]);

  useEffect(() => {
    if (orderDetails) setOpenDetailsDialog(true);
  }, [orderDetails]);

  // 🔥 Status formatters (same as admin for consistency)
  const formatOrderStatus = (status) => {
    switch (status) {
      case "pending":
        return "En attente";
      case "inProcess":
        return "En cours";
      case "inShipping":
        return "En livraison";
      case "rejected":
        return "Rejetée";
      case "delivered":
        return "Livré";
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

  // 🔥 Columns (shared logic for table + mobile cards)
  const columns = useMemo(
    () => [
      {
        key: "id",
        header: "ID",
        render: (order) => order._id.slice(-6),
      },
      {
        key: "date",
        header: "Date",
        render: (order) =>
          new Date(order.orderDate).toLocaleDateString("fr-FR"),
      },
      {
        key: "orderStatus",
        header: "Statut",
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
        render: (order) => `${order.totalAmount} DZD`,
      },
      {
        key: "actions",
        header: "Actions",
        render: (order) => (
          <Button
            size="sm"
            onClick={() => dispatch(getOrderDetailsForAdmin(order._id))}
          >
            Détails
          </Button>
        ),
      },
    ],
    [],
  );

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Commandes en cours (Manager)</CardTitle>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="text-center py-10 text-muted-foreground">
            Chargement des commandes...
          </div>
        ) : (
          <DataTable
            data={orders || []}
            columns={columns}
            searchPlaceholder="Rechercher par ID..."
            filterKey="_id"
            itemsPerPage={6}
          />
        )}
      </CardContent>

      {/* 🔥 Dialog OUTSIDE table (clean & stable) */}
      <Dialog
        open={openDetailsDialog}
        onOpenChange={() => {
          setOpenDetailsDialog(false);
          dispatch(resetOrderDetails());
        }}
      >
        <ManagerOrderDetailsView orderDetails={orderDetails} />
      </Dialog>
    </Card>
  );
}

export default ManagerOrdersView;
