import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

const KpiCard = ({ title, value }) => {
  const styles = {
    "Total Sales": {
      color: "text-blue-600",
      bg: "bg-blue-50",
      icon: "text-blue-600",
    },
    "Total Profit": {
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      icon: "text-emerald-600",
    },
    "Profit Margin": {
      color: "text-violet-600",
      bg: "bg-violet-50",
      icon: "text-violet-600",
    },
  };

  const style = styles[title] || styles["Total Sales"];

  return (
    <Card className="relative overflow-hidden border-0 shadow-sm ring-1 ring-border/60">
      <div
        className={`absolute left-0 top-0 h-full w-1 ${
          title === "Total Sales"
            ? "bg-blue-500"
            : title === "Total Profit"
              ? "bg-emerald-500"
              : "bg-violet-500"
        }`}
      />

      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>

        <div className={`rounded-lg p-2 ${style.bg}`}>
          <TrendingUp className={`h-4 w-4 ${style.icon}`} />
        </div>
      </CardHeader>

      <CardContent>
        <div className={`text-3xl font-bold tracking-tight ${style.color}`}>
          {value}
        </div>

        <p className="mt-1 text-xs text-muted-foreground">
          Based on selected filters
        </p>
      </CardContent>
    </Card>
  );
};

export default KpiCard;
