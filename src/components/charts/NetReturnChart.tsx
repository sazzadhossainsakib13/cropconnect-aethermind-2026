"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Language, SellingPlan } from "@/types/demo";
import { formatBdt } from "@/lib/formatting";

interface NetReturnChartProps {
  plans: SellingPlan[];
  language: Language;
}

export function NetReturnChart({ plans, language }: NetReturnChartProps) {
  const chartData = plans.map((plan) => ({
    name: plan.code,
    net: plan.estimatedNet,
    expenses: plan.totalExpense,
    gross: plan.grossSale,
  }));

  return (
    <div className="h-72 w-full" role="img" aria-label="Comparison chart of estimated farmer net return and expenses across sample selling plans">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 12, right: 16, left: 4, bottom: 8 }}
          barGap={6}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E2EBE3" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#173326", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "#D7E2D8" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#4A6355", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val: number) => `${Math.round(val / 1000)}k`}
          />
          <Tooltip
            cursor={{ fill: "#F0F5F0" }}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderColor: "#D7E2D8",
              borderRadius: "12px",
              fontSize: "12px",
              color: "#173326",
            }}
            formatter={(value, name) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              const label =
                name === "net"
                  ? language === "bn"
                    ? "আনুমানিক নিট আয়"
                    : "Estimated Net"
                  : name === "expenses"
                    ? language === "bn"
                      ? "মোট খরচ"
                      : "Harvest + Transport Cost"
                    : language === "bn"
                      ? "মোট বিক্রয়"
                      : "Gross Sale";
              return [formatBdt(numeric, language), label];
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
            formatter={(value) => {
              if (value === "net") {
                return language === "bn"
                  ? "আনুমানিক নিট আয় (BDT)"
                  : "Estimated Farmer Net (BDT)";
              }
              if (value === "expenses") {
                return language === "bn"
                  ? "তোলা ও পরিবহন খরচ (BDT)"
                  : "Harvest & Transport Cost (BDT)";
              }
              return value;
            }}
          />
          <Bar
            dataKey="net"
            stackId="return"
            fill="#176B3A"
            radius={[0, 0, 6, 6]}
          />
          <Bar
            dataKey="expenses"
            stackId="return"
            fill="#D9A441"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
