import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import MonthNavigator from "@/components/common/MonthNavigator";
import MonthlyLineChart from "@/components/common/MonthlyLineChart";
import { fetchProductStats } from "@/store/admin/products-slice"; // ← important

// Mock review distribution (we can make it real later)
const reviewDistribution = [
  { name: "5 ★", value: 60 },
  { name: "4 ★", value: 25 },
  { name: "3 ★", value: 10 },
  { name: "2 ★", value: 3 },
  { name: "1 ★", value: 2 },
];
const COLORS = ["#10b981", "#3b82f6", "#eab308", "#f97316", "#ef4444"];

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { productList, productStats, isStatsLoading } = useSelector(
    (state) => state.adminProducts,
  );

  const product = productList.find((p) => p._id === id);
  const stats = productStats?.stats;

  // Month selector (default = current real month)
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  const handlePreviousMonth = () => {
    setSelectedDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setSelectedDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };

  // Fetch real stats whenever product ID or selected month changes
  useEffect(() => {
    if (id) {
      const year = selectedDate.getFullYear();
      const month = selectedDate.getMonth() + 1;
      dispatch(fetchProductStats({ id, year, month }));
    }
  }, [id, selectedDate, dispatch]);

  // Use real data or fallback to 0
  const monthly = stats?.monthly || {};
  const allTime = stats?.allTime || {};

  const dailyData = monthly.dailyData || [];
  const totalUnits = monthly.totalUnits || 0;
  const totalRevenue = monthly.totalRevenue || 0;
  const totalCOGS = monthly.totalCOGS || 0;
  const totalProfit = monthly.totalProfit || 0;
  const profitMargin = monthly.profitMargin || 0;

  const allTimeUnits = allTime.totalUnits || 0;
  const allTimeProfit = allTime.totalProfit || 0;

  if (!product) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold">Produit non trouvé</h2>
        <Button onClick={() => navigate("/admin/products")} className="mt-6">
          ← Retour aux produits
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-screen-2xl mx-auto space-y-10">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2"
        >
          ← Retour aux produits
        </Button>
        <Badge variant="outline" className="text-base px-4 py-1">
          {product.promoType ? product.promoType.replace("_", " ") : "Standard"}
        </Badge>
      </div>

      <h1 className="text-4xl font-bold tracking-tight">{product.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Images + Description */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <div className="aspect-video w-full max-w-2xl mx-auto rounded-2xl overflow-hidden border bg-muted">
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images?.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`Image ${i + 1}`}
                  className="w-20 h-20 object-cover rounded-xl border-2 border-transparent hover:border-primary cursor-pointer transition-all"
                />
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {product.description?.length > 0 ? (
                product.description.map((sec, i) => (
                  <div key={i}>
                    <h4 className="font-semibold text-lg mb-1">{sec.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {sec.content}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">
                  Aucune description disponible.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informations du produit</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-y-6 text-sm">
              <div>
                <p className="text-muted-foreground">Catégorie</p>
                <p className="font-medium">{product.category}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Marque</p>
                <p className="font-medium">{product.brand}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Prix de vente</p>
                <p className="text-3xl font-bold">
                  {product.salePrice || product.price} DZD
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Prix d'achat</p>
                <p className="text-3xl font-bold text-amber-600">
                  {product.purchasePrice || 0} DZD
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Stock restant</p>
                <Badge
                  variant={product.totalStock > 10 ? "default" : "destructive"}
                  className="text-base"
                >
                  {product.totalStock} unités
                </Badge>
              </div>
              <div>
                <p className="text-muted-foreground">Note moyenne</p>
                <p className="text-3xl font-bold">
                  {product.averageReview || 0} ★
                </p>
              </div>
            </CardContent>
          </Card>

          {/* All-time KPIs */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">
                  Unités vendues (depuis toujours)
                </p>
                <p className="text-4xl font-bold text-primary">
                  {allTimeUnits}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">
                  Bénéfice total (depuis toujours)
                </p>
                <p className="text-4xl font-bold text-emerald-600">
                  {allTimeProfit} DZD
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Review pie */}
          <Card>
            <CardHeader>
              <CardTitle>Répartition des avis clients</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={reviewDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {reviewDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Monthly Performance */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">
          Performance des ventes et bénéfices
        </h2>

        <MonthNavigator
          selectedDate={selectedDate}
          onPrevious={handlePreviousMonth}
          onNext={handleNextMonth}
        />

        {isStatsLoading ? (
          <p className="text-center py-8 text-muted-foreground">
            Chargement des statistiques...
          </p>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-8">
              <MonthlyLineChart
                data={dailyData}
                title={`Unités vendues par jour — ${selectedDate.toLocaleString("fr-FR", { month: "long" })} ${selectedDate.getFullYear()}`}
              />
            </div>

            <div className="xl:col-span-4 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground">
                    Unités vendues
                  </p>
                  <p className="text-5xl font-bold text-primary">
                    {totalUnits}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground">
                    Chiffre d'affaires
                  </p>
                  <p className="text-5xl font-bold">
                    {totalRevenue.toLocaleString()} DZD
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground">
                    Coût des marchandises vendues (COGS)
                  </p>
                  <p className="text-5xl font-bold text-amber-600">
                    {totalCOGS.toLocaleString()} DZD
                  </p>
                </CardContent>
              </Card>

              <Card className="border-emerald-200 bg-emerald-50 dark:bg-emerald-950">
                <CardContent className="p-6">
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    Bénéfice net
                  </p>
                  <p className="text-5xl font-bold text-emerald-600">
                    {totalProfit.toLocaleString()} DZD
                  </p>
                  <p className="text-sm mt-2 text-emerald-600">
                    Marge :{" "}
                    <span className="font-semibold">{profitMargin}%</span>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
