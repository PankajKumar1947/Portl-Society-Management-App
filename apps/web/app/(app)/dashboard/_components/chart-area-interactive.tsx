"use client";

import * as React from "react";
import { ActivityIcon } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { useGetVisitorLogs } from "@repo/operations";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import { dashboardContent } from "@/content/dashboard";
import { useIsMobile } from "@/hooks/use-mobile";

const chartConfig = {
  activity: {
    label: "Gate Activity",
  },
  entries: {
    label: "Entries",
    color: "var(--primary)",
  },
  exits: {
    label: "Exits",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const subscribeNoop = () => () => {};

export function ChartAreaInteractive() {
  const isMobile = useIsMobile();
  const [selectedTimeRange, setSelectedTimeRange] = React.useState<
    string | null
  >(null);
  const isClient = React.useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const timeRange = selectedTimeRange ?? (isMobile ? "7d" : "30d");

  const { data: logs = [] } = useGetVisitorLogs();

  const chartData = React.useMemo(() => {
    if (!isClient) return [];

    const referenceDate = new Date();
    const daysToShow = timeRange === "90d" ? 90 : timeRange === "7d" ? 7 : 30;
    const buckets = new Map<string, { entries: number; exits: number }>();

    for (let i = daysToShow - 1; i >= 0; i--) {
      const day = new Date(referenceDate);
      day.setDate(day.getDate() - i);
      buckets.set(toDateKey(day), { entries: 0, exits: 0 });
    }

    for (const log of logs) {
      for (const entry of log.entries ?? []) {
        if (entry.enteredAt) {
          const key = toDateKey(new Date(entry.enteredAt));
          const bucket = buckets.get(key);
          if (bucket) bucket.entries += 1;
        }
        if (entry.exitedAt) {
          const key = toDateKey(new Date(entry.exitedAt));
          const bucket = buckets.get(key);
          if (bucket) bucket.exits += 1;
        }
      }
    }

    return Array.from(buckets.entries()).map(([date, counts]) => ({
      date,
      entries: counts.entries,
      exits: counts.exits,
    }));
  }, [logs, isClient, timeRange]);

  const activeRangeLabel =
    dashboardContent.chart.ranges.find((r) => r.value === timeRange)?.label ??
    "Last 30 days";

  return (
    <Card className="@container/card">
      <CardHeader>
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-ink">
            <ActivityIcon className="size-4" />
          </div>
          <div>
            <CardTitle>Visitor Gate Activity</CardTitle>
            <CardDescription>
              <span className="hidden @lg/card:block">
                Daily visitor entries and exits ({activeRangeLabel.toLowerCase()})
              </span>
              <span className="@lg/card:hidden">{activeRangeLabel}</span>
            </CardDescription>
          </div>
        </div>
        <CardAction>
          <ToggleGroup
            multiple={false}
            value={timeRange ? [timeRange] : []}
            onValueChange={(value) => {
              setSelectedTimeRange(value[0] ?? "30d");
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @3xl/card:flex"
          >
            {dashboardContent.chart.ranges.map((range) => (
              <ToggleGroupItem key={range.value} value={range.value}>
                {range.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value !== null) {
                setSelectedTimeRange(value);
              }
            }}
          >
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @3xl/card:hidden"
              size="sm"
              aria-label={dashboardContent.chart.selectAriaLabel}
            >
              <SelectValue placeholder={activeRangeLabel} />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {dashboardContent.chart.ranges.map((range) => (
                <SelectItem
                  key={range.value}
                  value={range.value}
                  className="rounded-lg"
                >
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-62.5 w-full"
        >
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="fillEntries" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-entries)"
                  stopOpacity={0.85}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-entries)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillExits" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-exits)"
                  stopOpacity={0.75}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-exits)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="exits"
              type="monotone"
              fill="url(#fillExits)"
              stroke="var(--color-exits)"
              stackId="a"
            />
            <Area
              dataKey="entries"
              type="monotone"
              fill="url(#fillEntries)"
              stroke="var(--color-entries)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
