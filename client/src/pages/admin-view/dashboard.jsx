import { useEffect } from "react";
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

function AdminDashboard() {
  const dispatch = useDispatch();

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
    dispatch(fetchAllProducts());
    dispatch(fetchAllCategories());
    dispatch(getAllOrdersForAdmin());
    dispatch(getTopSellingProducts());
    dispatch(getTopEarningProducts());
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
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <Card className="rounded-2xl shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>En attente</CardTitle>
            <Loader2 className="text-rose-400" />
          </CardHeader>
          <CardContent>
            <p className="text-4xl rounded-2xl font-bold">
              {pendingOrdersCount}
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>En cours</CardTitle>
            <WorkflowIcon className="text-amber-400" />
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{inProcessOrdersCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>En livraison</CardTitle>
            <ShipIcon className="text-cyan-500" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{inShippingOrdersCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Rejetées</CardTitle>
            <XCircle className="text-red" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{rejectedOrdersCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Livrés</CardTitle>
            <CheckCircle className="text-green" />
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold text-primary">
              {deliveredOrdersCount}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle>Total Produits</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{productList.length}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Total Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{categoryList.length}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Total Commandes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{orderList.length}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Total Revenus</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalRevenue.toFixed(2)} DZD</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Produits par Catégorie</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="products" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminDashboard;
