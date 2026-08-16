import {
  LineChart,
  Line,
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

const SalesTrendChart = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Sales & Profit</CardTitle>
        <CardDescription>Performance over time</CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={330}>
          <LineChart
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

            <XAxis
              dataKey="period"
              angle={-45}
              textAnchor="end"
              height={80}
              interval="preserveStartEnd"
            />

            <YAxis tickFormatter={formatCurrencyAxis} />

            <Tooltip formatter={(value) => formatCurrency(value)} />

            <Legend />

            <Line
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="var(--chart-1)"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="profit"
              name="Profit"
              stroke="var(--chart-2)"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default SalesTrendChart;
