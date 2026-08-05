import { Card, CardContent, CardHeader } from "@/components/ui";
import type { PanchangTimingItem } from "@/lib/panchang/panchang-view-model";

export interface PanchangTimingGridProps {
  timings: PanchangTimingItem[];
}

function formatOffset(value: number): string {
  return `UTC${value >= 0 ? "+" : ""}${String(value)}`;
}

export function PanchangTimingGrid({ timings }: PanchangTimingGridProps) {
  return (
    <section aria-labelledby="panchang-timing-heading" className="space-y-4">
      <h2
        id="panchang-timing-heading"
        className="text-heading-2 font-semibold tracking-tight"
      >
        Timing
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {timings.map((timing) => (
          <Card key={timing.id}>
            <CardHeader className="pb-3">
              <h3 className="text-heading-4 font-semibold tracking-tight">
                {timing.label}
              </h3>
            </CardHeader>
            <CardContent className="space-y-2">
              {timing.availability === "unavailable" ? (
                <p className="text-body-small text-muted-foreground">
                  Unavailable for this calculation
                </p>
              ) : (
                <>
                  <p className="[overflow-wrap:anywhere] font-mono text-data font-semibold tabular-nums">
                    {timing.localTime}
                  </p>
                  {timing.utcDateTime === null ? null : (
                    <p
                      aria-label={`Coordinated Universal Time: ${timing.utcDateTime}`}
                      className="[overflow-wrap:anywhere] font-mono text-caption text-muted-foreground tabular-nums"
                    >
                      UTC: {timing.utcDateTime}
                    </p>
                  )}
                </>
              )}
              <p className="font-mono text-caption text-muted-foreground tabular-nums">
                <span className="sr-only">
                  Coordinated Universal Time offset{" "}
                  {String(timing.timezoneOffset)}
                </span>
                <span aria-hidden="true">
                  {formatOffset(timing.timezoneOffset)}
                </span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
