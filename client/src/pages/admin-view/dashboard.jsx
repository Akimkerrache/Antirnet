import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "@/store/admin/products-slice";
import { fetchAllCategories } from "@/store/admin/category-slice";
import {
  getAllOrdersForAdmin,
  getTopSellingProducts,
  getTopEarningProducts,
} from "@/store/admin/order-slice";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TopProductsChart from "@/components/common/TopProductsChart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  CheckCircle,
  Loader2,
  ShipIcon,
  WorkflowIcon,
  XCircle,
} from "lucide-react";
import PageLoader from "@/components/common/page-loader";

function AdminDashboard() {
  const dispatch = useDispatch();
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);

  const { productList = [] } =
    useSelector((state) => state.adminProducts) || {};

  const { categoryList = [] } =
    useSelector((state) => state.adminCategory) || {};

  const orderList = useSelector((state) => state.adminOrder?.orderList || []);
  const topSelling = useSelector(
    (state) => state.adminOrder?.topSellingProducts || [],
  );
  const topEarning = useSelector(
    (state) => state.adminOrder?.topEarningProducts || [],
  );

  const pendingOrdersCount = orderList.filter(
    (order) => order.orderStatus === "pending",
  ).length;
  const inProcessOrdersCount = orderList.filter(
    (order) => order.orderStatus === "inProcess",
  ).length;
  const inShippingOrdersCount = orderList.filter(
    (order) => order.orderStatus === "inShipping",
  ).length;
  const deliveredOrdersCount = orderList.filter(
    (order) => order.orderStatus === "delivered",
  ).length;
  const rejectedOrdersCount = orderList.filter(
    (order) => order.orderStatus === "rejected",
  ).length;

  useEffect(() => {
    let isMounted = true;
    const requests = [
      dispatch(fetchAllProducts()),
      dispatch(fetchAllCategories()),
      dispatch(getAllOrdersForAdmin()),
      dispatch(getTopSellingProducts()),
      dispatch(getTopEarningProducts()),
    ];

    Promise.all(requests).then(() => {
      if (isMounted) setIsDashboardLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  const chartData = categoryList.map((category) => {
    const totalProducts = productList.filter(
      (product) => product.category === category._id,
    ).length;

    return {
      name: category.nameCat,
      products: totalProducts,
    };
  });

  const totalRevenue = orderList.reduce(
    (sum, order) => sum + (order?.totalAmount || 0),
    0,
  );
  return (
    <>
    {isDashboardLoading && <PageLoader />}
    <div className="mx-auto w-full max-w-screen-2xl min-w-0 space-y-5 sm:space-y-7">
      <h1 className="text-2xl font-bold sm:text-3xl">Admin Dashboard</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
        <Card className="rounded-2xl shadow-md">
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              En attente
            </CardTitle>
            <Loader2 className="h-5 w-5 shrink-0 text-rose-400" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">
              {pendingOrdersCount}
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-md">
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              En cours
            </CardTitle>
            <WorkflowIcon className="h-5 w-5 shrink-0 text-amber-400" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">
              {inProcessOrdersCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              En livraison
            </CardTitle>
            <ShipIcon className="h-5 w-5 shrink-0 text-cyan-500" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">
              {inShippingOrdersCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              Rejetées
            </CardTitle>
            <XCircle className="h-5 w-5 shrink-0 text-red" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold sm:text-4xl">
              {rejectedOrdersCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              Livrés
            </CardTitle>
            <CheckCircle className="h-5 w-5 shrink-0 text-green" />
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-3xl font-bold text-primary sm:text-4xl">
              {deliveredOrdersCount}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        <Card className="rounded-2xl shadow-md">
          <CardHeader className="p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              Total Produits
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-2xl font-bold sm:text-3xl">
              {productList.length}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              Total Categories
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-2xl font-bold sm:text-3xl">
              {categoryList.length}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              Total Commandes
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-2xl font-bold sm:text-3xl">
              {orderList.length}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="p-4 sm:p-5">
            <CardTitle className="text-sm leading-tight sm:text-base">
              Total Revenus
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-5 sm:pb-5">
            <p className="text-lg font-bold sm:text-3xl">
              {totalRevenue.toFixed(2)} DZD
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
        <TopProductsChart
          title="🔥 Top 5 Meilleurs Vendeurs"
          data={topSelling}
          dataKey="unitsSold"
          color="#10b981"
        />

        <TopProductsChart
          title="💰 Top 5 Plus Rentables"
          data={topEarning}
          dataKey="profit"
          color="#8b5cf6"
        />
      </div>

      {/* ===== CHART SECTION ===== */}
      <Card className="min-w-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-2xl">
            Produits par Catégorie
          </CardTitle>
        </CardHeader>

        <CardContent className="min-w-0 px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="overflow-x-auto">
            <div className="h-[320px] min-w-[34rem] sm:h-[380px] sm:min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 8, right: 12, left: 0, bottom: 52 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    angle={-30}
                    textAnchor="end"
                    height={64}
                    tick={{ fontSize: 11 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="products" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
    </>
  );
}

export default AdminDashboard;
