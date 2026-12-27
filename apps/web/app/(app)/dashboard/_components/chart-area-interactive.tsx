"use client";

import * as React from "react";
import { ActivityIcon } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import type { DashboardOverviewData } from "@repo/schema";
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

export function ChartAreaInteractive({
  gateActivity = [],
}: {
  gateActivity?: DashboardOverviewData["gateActivity"];
}) {
  const isMobile = useIsMobile();
  const [selectedTimeRange, setSelectedTimeRange] = React.useState<
    string | null
  >(null);
  const timeRange = selectedTimeRange ?? (isMobile ? "7d" : "30d");

  const chartData = React.useMemo(() => {
    const daysToShow = timeRange === "90d" ? 90 : timeRange === "7d" ? 7 : 30;
    return gateActivity.slice(-daysToShow);
  }, [gateActivity, timeRange]);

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
