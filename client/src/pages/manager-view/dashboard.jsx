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
import PageLoader from "@/components/common/page-loader";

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
    <>
    {isLoading && <PageLoader />}
    <div className="mx-auto w-full max-w-screen-2xl min-w-0 space-y-5 sm:space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold sm:text-3xl">Tableau de bord Manager</h1>
        <Badge variant="outline" className="max-w-full truncate px-3 py-1.5 text-sm sm:px-4 sm:py-2 sm:text-base">
          {user?.userName || "Manager"}
        </Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">Commandes en attente</CardTitle>
            <Loader2 className="h-5 w-5 shrink-0 text-rose-400" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">{totalPendingOrders}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">En cours</CardTitle>
            <WorkflowIcon className="h-5 w-5 shrink-0 text-amber-400" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">{totalInProcess}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">En livraison</CardTitle>
            <ShipIcon className="h-5 w-5 shrink-0 text-cyan-500" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">{totalShipping}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">Rejetées</CardTitle>
            <XCircle className="h-5 w-5 shrink-0 text-red" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">{totalRejected}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">Produits vendus</CardTitle>
            <TrendingUp className="h-5 w-5 shrink-0 text-green-600" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold text-primary sm:text-4xl">{totalUnits}</p>
          </CardContent>
        </Card>

        <Card className="border-emerald-200 bg-emerald-50 dark:bg-emerald-950">
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">Bonus (200 DZD / produit)</CardTitle>
            <Gift className="h-5 w-5 shrink-0 text-amber-600" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-2xl font-bold text-emerald-600 sm:text-4xl">
              {totalBonus.toLocaleString()} DZD
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Period + Navigation */}
      <div className="flex min-w-0 flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex w-full gap-2 sm:w-auto">
          {["daily", "weekly", "monthly"].map((p) => (
            <Button
              key={p}
              variant={period === p ? "default" : "outline"}
              onClick={() => setPeriod(p)}
              className="min-w-0 flex-1 px-2 text-xs sm:flex-none sm:px-4 sm:text-sm"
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
      <Card className="min-w-0 overflow-hidden">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-2xl">
            {period === "daily"
              ? "Ventes par jour"
              : period === "weekly"
                ? "Ventes par semaine"
                : "Ventes par mois"}
          </CardTitle>
        </CardHeader>
        <CardContent className="min-w-0 px-3 pb-3 sm:px-6 sm:pb-6">
          <div className="h-[280px] w-full sm:h-[360px] lg:h-[420px]">
            <ManagerSalesChart data={chartData} period={period} />
          </div>
        </CardContent>
      </Card>
    </div>
    </>
  );
}

export default ManagerDashboard;
