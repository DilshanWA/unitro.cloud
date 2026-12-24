"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type ChartData = {
  date: string;
  rate: number;
};

type Props = {
  from: string;
  to: string;
};

const periods = [
  { label: "1W", days: 7 },
  { label: "1M", days: 30 },
  { label: "3M", days: 90 },
  { label: "1Y", days: 365 },
  { label: "5Y", days: 1825 },
];

export default function CurrencyChart({
  from,
  to,
}: Props) {
  const [data, setData] = useState<ChartData[]>([]);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchHistory() {
      setLoading(true);
      setError("");
      setData([]);

      try {
        const response = await fetch(
          `/api/history?from=${from}&to=${to}&days=${days}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load chart");
        }

        const result: ChartData[] = await response.json();

        setData(result);
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load exchange rate history.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchHistory();

    return () => controller.abort();
  }, [from, to, days]);

  return (
    <div className='rounded-2xl border border-blue-100 bg-card p-4 shadow-[0_12px_36px_rgba(0,0,0,0.18)]'>
    <h2 className='text-lg font-semibold text-foreground'>
        {from} to {to} Exchange Rate
      </h2>

    <p className='mb-4 text-sm text-slate-600'>
        Historical exchange rates
      </p>

      {loading ? (
      <div className='h-[300px] animate-pulse rounded-lg bg-slate-100' />
      ) : error ? (
      <p role='alert' className='py-20 text-center text-foreground'>
          {error}
        </p>
      ) : data.length === 0 ? (
      <p className='py-20 text-center text-foreground'>
          No historical data available.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="chartGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor='#2563EB'
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor='#06B6D4'
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#b8c4d1' }}
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
              minTickGap={30}
            />

            <YAxis
              domain={["auto", "auto"]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#b8c4d1' }}
              width={60}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#10151d',
                border: '1px solid #26313e',
                borderRadius: '8px',
                color: '#f4f7fb',
                boxShadow: '0 8px 24px rgba(37, 99, 235, 0.12)',
              }}
              itemStyle={{ color: '#f4f7fb' }}
              labelStyle={{ color: '#b8c4d1' }}
              formatter={(value) => [
                `${Number(value).toFixed(4)} ${to}`,
                "Exchange rate",
              ]}
            />

            <Area
              type="monotone"
              dataKey="rate"
              stroke='#2563EB'
              strokeWidth={2.5}
              fill='url(#chartGradient)'
              activeDot={{
                r: 5,
                fill: '#4F46E5',
                stroke: '#FFFFFF',
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}

     <div className="mt-4 flex flex-wrap justify-center gap-2">
        {periods.map((period) => (
            <button
            key={period.label}
            onClick={() => setDays(period.days)}
            type="button"
            className={`rounded-md border px-3 py-1.5 text-[5] font-medium transition-colors ${
                days === period.days
                ? "border-blue-600 bg-blue-600 !text-white"
                : "border-blue-100 bg-slate-50 !text-slate-700 hover:bg-blue-50"
            }`}
            >
            {period.label}
            </button>
        ))}
        </div>
    </div>
  );
}