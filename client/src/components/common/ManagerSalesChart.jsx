import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import PropTypes from "prop-types";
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
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 12, right: 8, left: 0, bottom: 8 }}
      >
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis
          dataKey="date"
          tickFormatter={formatLabel}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10 }}
          interval="preserveStartEnd"
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={40}
          tick={{ fontSize: 10 }}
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
          strokeWidth={3}
          dot={{ r: 3, fill: "#10b981" }}
          activeDot={{ r: 6 }}
          name="Unités vendues"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default ManagerSalesChart;

ManagerSalesChart.propTypes = {
  data: PropTypes.array.isRequired,
  period: PropTypes.oneOf(["daily", "weekly", "monthly"]).isRequired,
};
