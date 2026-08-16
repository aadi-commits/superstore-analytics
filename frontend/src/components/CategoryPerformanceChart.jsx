import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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

const CategoryPerformanceChart = ({ data }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sales by Category</CardTitle>
        <CardDescription>Category-level sales performance</CardDescription>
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
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="Category" />

            <YAxis tickFormatter={formatCurrencyAxis} />

            <Tooltip formatter={(value) => formatCurrency(value)} />

            <Bar
              dataKey="sales"
              name="Sales"
              fill="var(--chart-1)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default CategoryPerformanceChart;
