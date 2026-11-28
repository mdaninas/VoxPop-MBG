"use client";

import * as React from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartTooltip } from "./chart-tooltip";
import { SENTIMENT_META, SENTIMENT_ORDER } from "@/lib/constants";
import { formatDate, formatMonthYear, formatNumber } from "@/lib/format";
import { getDictionary, interpolate, sentimentLabel } from "@/lib/i18n";
import type { Locale, TimelinePoint } from "@/lib/types";

interface WeekRow extends TimelinePoint {
  // 0-100: sqrt(total / busiest week), so the two spikes don't flatten the
  // other weeks. Segments inside a column keep their true proportions.
  height: number;
}

interface ColumnShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: WeekRow;
}

function roundedTopPath(x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height);
  return `M${x},${y + height} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} H${x + width - r} A${r},${r} 0 0 1 ${x + width},${y + r} V${y + height} Z`;
}

function toRows(data: TimelinePoint[]): WeekRow[] {
  const busiest = Math.max(1, ...data.map((week) => week.total));
  return data.map((week) => ({
    ...week,
    height: week.total > 0 ? Math.sqrt(week.total / busiest) * 100 : 0,
  }));
}

export function WeeklyVolumeChart({
  data,
  locale,
}: {
  data: TimelinePoint[];
  locale: Locale;
}) {
  const t = getDictionary(locale);
  const clipPrefix = `wk${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [narrow, setNarrow] = React.useState(false);
  const rows = React.useMemo(() => toRows(data), [data]);

  const axisLabels = Array.from(new Set([
    data[0],
    data[Math.floor(data.length / 2)],
    data[data.length - 1],
  ].map((week) => formatMonthYear(week.date, locale))));
  const description = interpolate(t.sentimentPage.weeklyAria, {
    start: formatDate(data[0].date, locale),
    end: formatDate(data[data.length - 1].date, locale),
  });

  function renderColumn(props: ColumnShapeProps) {
    const { x = 0, y = 0, width = 0, height = 0, payload } = props;
    if (!payload || height <= 0 || width <= 0) return <g />;
    const sum = SENTIMENT_ORDER.reduce((total, label) => total + payload[label], 0) || 1;
    const clipId = `${clipPrefix}-${payload.date}`;
    let bottom = y + height;
    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <path d={roundedTopPath(x, y, width, height, 4)} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          {SENTIMENT_ORDER.map((label) => {
            const segment = (payload[label] / sum) * height;
            bottom -= segment;
            if (segment <= 0) return null;
            return (
              <rect
                key={label}
                x={x}
                y={bottom}
                width={width}
                height={segment}
                fill={SENTIMENT_META[label].color}
              />
            );
          })}
        </g>
      </g>
    );
  }

  return (
    <figure className="mt-[22px]">
      <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
        {SENTIMENT_ORDER.map((label) => (
          <li key={label} className="flex items-center gap-2 text-xs font-semibold text-ink/78">
            <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: SENTIMENT_META[label].color }} aria-hidden="true" />
            {sentimentLabel(label, locale)}
          </li>
        ))}
      </ul>
      <div className="h-[200px] border-b border-ink/15 sm:h-[250px] lg:h-[300px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
          onResize={(width) => setNarrow(width < 480)}
        >
          <BarChart
            data={rows}
            title={description}
            accessibilityLayer
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            barCategoryGap={narrow ? 1 : 2}
          >
            <XAxis dataKey="date" hide />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              cursor={{ fill: "rgba(34,48,63,0.05)" }}
              isAnimationActive={false}
              content={({ active, payload }) => {
                const week = payload?.[0]?.payload as WeekRow | undefined;
                if (!active || !week) return null;
                return (
                  <ChartTooltip
                    label={interpolate(t.sentimentPage.weeklyTooltip, {
                      week: formatDate(week.date, locale),
                      count: formatNumber(week.total, locale),
                    })}
                    items={SENTIMENT_ORDER.map((label) => ({
                      name: sentimentLabel(label, locale),
                      value: formatNumber(week[label], locale),
                      color: SENTIMENT_META[label].color,
                    }))}
                  />
                );
              }}
            />
            <Bar dataKey="height" shape={renderColumn} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="mt-2.5 flex justify-between font-mono text-[11px] text-ink/78">
        {axisLabels.map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </figcaption>
    </figure>
  );
}
