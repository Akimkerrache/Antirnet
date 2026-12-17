import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function ManagerSalesChart({ data = [], period }) {
  // Format label for better readability
  const formatLabel = (value) => {
    if (!value) return "";
    if (period === "daily") {
      return new Date(value).toLocaleDateString("fr-FR", { day: "numeric" });
    }
    if (period === "weekly") {
      return `S ${new Date(value).toLocaleDateString("fr-FR", { day: "numeric" })}`;
    }
    return new Date(value).toLocaleDateString("fr-FR", { month: "short" });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {period === "daily"
            ? "Ventes quotidiennes"
            : period === "weekly"
              ? "Ventes hebdomadaires"
              : "Ventes mensuelles"}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <ResponsiveContainer width="100%" height={420}>
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis
              dataKey="date"
              tickFormatter={formatLabel}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => value}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              labelFormatter={(date) =>
                new Date(date).toLocaleDateString("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              }
            />
            <Line
              type="monotone"
              dataKey="unitsSold"
              stroke="#10b981"
              strokeWidth={5}
              dot={{ r: 6, fill: "#10b981" }}
              activeDot={{ r: 8 }}
              name="Unités vendues"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export default ManagerSalesChart;
