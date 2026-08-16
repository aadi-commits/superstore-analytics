import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { formatCurrency, formatCurrencyAxis } from "../utils/formatters";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const RegionPerformanceChart = ({ data }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Regional Performance</CardTitle>
        <CardDescription>Sales and profit comparison by region</CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              opacity={0.45}
            />

            <XAxis dataKey="Region" />

            <YAxis tickFormatter={formatCurrencyAxis} />

            <Tooltip formatter={(value) => formatCurrency(value)} />

            <Legend />

            <Bar
              dataKey="sales"
              name="Sales"
              fill="var(--chart-1)"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="profit"
              name="Profit"
              fill="var(--chart-2)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RegionPerformanceChart;
