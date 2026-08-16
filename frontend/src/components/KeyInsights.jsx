import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import {
  Trophy,
  Package,
  TrendingDown,
  Users,
  TrendingUp,
  CircleDollarSign,
  Lightbulb,
} from "lucide-react";

const insightConfig = {
  region: {
    icon: Trophy,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  category: {
    icon: Package,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  margin: {
    icon: TrendingDown,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-100",
  },
  segment: {
    icon: Users,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  sales: {
    icon: TrendingUp,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  profitability: {
    icon: CircleDollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
};

const insightActions = {
  region:
    "Use regional profitability to prioritize sales and operational focus.",
  category:
    "Prioritize high-performing categories while reviewing weaker margins.",
  margin: "Review pricing, costs, and discounting where margins are weak.",
  segment: "Use segment profitability to focus customer and sales strategies.",
  sales:
    "Use the strongest sales periods to support planning and inventory decisions.",
  profitability:
    "Monitor the selected combination closely to protect profitability.",
};

const KeyInsights = ({ data }) => {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          Key Insights
        </CardTitle>

        <CardDescription>Findings from the selected data</CardDescription>
      </CardHeader>

      <CardContent>
        {!data || data.length === 0 ? (
          <div className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">
            No insights available for the selected filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {data.slice(0, 4).map((insight) => {
              const config = insightConfig[insight.type] || insightConfig.sales;

              const Icon = config.icon;

              return (
                <div
                  key={`${insight.type}-${insight.title}`}
                  className={`rounded-xl border p-3 ${config.border}`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`shrink-0 rounded-lg p-2 ${config.bg}`}>
                      <Icon className={`h-4 w-4 ${config.color}`} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold">{insight.title}</h3>

                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {insight.message}
                      </p>

                      <p className="mt-2 text-[11px] leading-4 text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          So what:
                        </span>{" "}
                        {insightActions[insight.type] ||
                          "Use this finding to guide business decisions."}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default KeyInsights;
