"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { currency } from "@/lib/calculations";
import { HomeEstimate } from "@/lib/types";

export function EquityChart({ home }: { home: HomeEstimate }) {
  const data = [
    { name: "Low", value: home.valueLow, equity: home.equityLow },
    { name: "Mid", value: home.valueMid, equity: home.equityMid },
    { name: "High", value: home.valueHigh, equity: home.equityHigh }
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 0, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(8,17,31,0.10)" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#526071", fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "#526071", fontSize: 12 }} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
          <Tooltip formatter={(value) => currency(Number(value))} cursor={{ fill: "rgba(103,232,249,0.14)" }} />
          <Bar dataKey="value" name="Home value" fill="#2563EB" radius={[6, 6, 0, 0]} />
          <Bar dataKey="equity" name="Estimated equity" fill="#10B981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
