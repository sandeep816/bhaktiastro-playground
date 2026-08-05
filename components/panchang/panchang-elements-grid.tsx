import { Card, CardContent, CardHeader } from "@/components/ui";
import type { PanchangElementItem } from "@/lib/panchang/panchang-view-model";

export interface PanchangElementsGridProps {
  elements: PanchangElementItem[];
}

export function PanchangElementsGrid({ elements }: PanchangElementsGridProps) {
  return (
    <section aria-labelledby="panchang-elements-heading" className="space-y-4">
      <h2
        id="panchang-elements-heading"
        className="text-heading-2 font-semibold tracking-tight"
      >
        Panchang Elements
      </h2>
      <div className="grid gap-4 xl:grid-cols-2">
        {elements.map((element) => (
          <Card key={element.id}>
            <CardHeader>
              <h3 className="text-heading-3 font-semibold tracking-tight">
                {element.label}
              </h3>
            </CardHeader>
            <CardContent className="space-y-5">
              <dl className="grid gap-2 text-body-small">
                <div>
                  <dt className="text-muted-foreground">English</dt>
                  <dd className="[overflow-wrap:anywhere] text-body-large font-semibold">
                    {element.names.english}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Hindi</dt>
                  <dd className="[overflow-wrap:anywhere]">
                    {element.names.hindi}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Sanskrit</dt>
                  <dd className="[overflow-wrap:anywhere]">
                    {element.names.sanskrit}
                  </dd>
                </div>
              </dl>

              <dl className="divide-y divide-border text-body-small">
                {element.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                  >
                    <dt className="text-muted-foreground">{detail.label}</dt>
                    <dd className="[overflow-wrap:anywhere] font-mono tabular-nums sm:text-right">
                      {String(detail.value)}
                    </dd>
                  </div>
                ))}
                {element.endsAtLocal === null ? null : (
                  <div className="grid gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <dt className="text-muted-foreground">
                      Ends at local time
                    </dt>
                    <dd className="[overflow-wrap:anywhere] font-mono tabular-nums sm:text-right">
                      {element.endsAtLocal}
                    </dd>
                  </div>
                )}
                {element.endsAtUtc === null ? null : (
                  <div className="grid gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <dt className="text-muted-foreground">
                      <span className="sr-only">
                        Ends at Coordinated Universal Time
                      </span>
                      <span aria-hidden="true">Ends at UTC</span>
                    </dt>
                    <dd className="[overflow-wrap:anywhere] font-mono tabular-nums sm:text-right">
                      {element.endsAtUtc}
                    </dd>
                  </div>
                )}
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
