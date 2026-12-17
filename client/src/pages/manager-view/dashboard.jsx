import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getManagerStats } from "@/store/manager-slice";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ManagerSalesChart from "@/components/common/ManagerSalesChart";
import MonthNavigator from "@/components/common/MonthNavigator";
import {
  TrendingUp,
  Gift,
  Loader2,
  WorkflowIcon,
  ShipIcon,
  XCircle,
} from "lucide-react";

function ManagerDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // Correct selector from your managerSlice
  const managerData = useSelector((state) => state.manager);

  // Destructure for easier use
  const { stats, isLoading } = managerData || {};

  const [period, setPeriod] = useState("daily");
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Fetch stats whenever period or date changes
  useEffect(() => {
    const dateStr = selectedDate.toISOString().split("T")[0];
    dispatch(getManagerStats({ period, date: dateStr }));
  }, [dispatch, period, selectedDate]);

  // Data for chart
  const chartData = stats?.data || [];
  const totalUnits = stats?.totalUnits || 0;
  const totalBonus = stats?.bonus || 0;

  const totalPendingOrders = stats?.totalPendingOrders || 0;
  const totalInProcess = stats?.totalInProcess || 0;
  const totalShipping = stats?.totalShipping || 0;
  const totalRejected = stats?.totalRejected || 0;

  return (
    <div className="p-6 space-y-8 max-w-screen-2xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Tableau de bord Manager</h1>
        <Badge variant="outline" className="text-base px-4 py-2">
          {user?.userName || "Manager"}
        </Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Commandes en attente</CardTitle>
            <Loader2 className="text-rose-400" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{totalPendingOrders}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>En cours</CardTitle>
            <WorkflowIcon className="text-amber-400" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{totalInProcess}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>En livraison</CardTitle>
            <ShipIcon className="text-cyan-500" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{totalShipping}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Rejetées</CardTitle>
            <XCircle className="text-red" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{totalRejected}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Produits vendus</CardTitle>
            <TrendingUp className="text-green-600" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold text-primary">{totalUnits}</p>
          </CardContent>
        </Card>

        <Card className="border-emerald-200 bg-emerald-50 dark:bg-emerald-950">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Bonus (200 DZD / produit)</CardTitle>
            <Gift className="text-amber-600" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold text-emerald-600">
              {totalBonus.toLocaleString()} DZD
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Period + Navigation */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex gap-2">
          {["daily", "weekly", "monthly"].map((p) => (
            <Button
              key={p}
              variant={period === p ? "default" : "outline"}
              onClick={() => setPeriod(p)}
            >
              {p === "daily"
                ? "Quotidien"
                : p === "weekly"
                  ? "Hebdomadaire"
                  : "Mensuel"}
            </Button>
          ))}
        </div>

        <MonthNavigator
          selectedDate={selectedDate}
          onPrevious={() => {
            const newDate = new Date(selectedDate);
            newDate.setDate(
              newDate.getDate() -
                (period === "daily" ? 1 : period === "weekly" ? 7 : 30),
            );
            setSelectedDate(newDate);
          }}
          onNext={() => {
            const newDate = new Date(selectedDate);
            newDate.setDate(
              newDate.getDate() +
                (period === "daily" ? 1 : period === "weekly" ? 7 : 30),
            );
            setSelectedDate(newDate);
          }}
        />
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>
            {period === "daily"
              ? "Ventes par jour"
              : period === "weekly"
                ? "Ventes par semaine"
                : "Ventes par mois"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-center py-12 text-muted-foreground">
              Chargement des données...
            </p>
          ) : (
            <ManagerSalesChart data={chartData} period={period} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default ManagerDashboard;
