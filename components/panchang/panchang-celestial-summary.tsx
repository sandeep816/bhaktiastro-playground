import { Badge, Card, CardContent, CardHeader } from "@/components/ui";
import type { PanchangPlanetItem } from "@/lib/panchang/panchang-view-model";

export interface PanchangCelestialSummaryProps {
  planets: PanchangPlanetItem[];
}

export function PanchangCelestialSummary({
  planets,
}: PanchangCelestialSummaryProps) {
  return (
    <section aria-labelledby="panchang-celestial-heading" className="space-y-4">
      <h2
        id="panchang-celestial-heading"
        className="text-heading-2 font-semibold tracking-tight"
      >
        Sun and Moon Technical Summary
      </h2>
      <div className="grid gap-4 xl:grid-cols-2">
        {planets.map((planet) => (
          <Card key={planet.id}>
            <CardHeader>
              <h3 className="text-heading-3 font-semibold tracking-tight">
                {planet.label}
              </h3>
            </CardHeader>
            <CardContent>
              <dl className="divide-y divide-border text-body-small">
                {technicalRow("Engine planet", planet.planet)}
                {technicalRow("Rashi name (Hindi)", planet.rashiNameHindi)}
                {technicalRow(
                  "Rashi index (zero-based)",
                  String(planet.rashiIndex),
                )}
                {technicalRow(
                  "Degree in Rashi",
                  `${String(planet.degreeInRashi)}°`,
                )}
                {technicalRow(
                  "Sidereal longitude",
                  `${String(planet.siderealLongitude)}°`,
                )}
                {technicalRow(
                  "Tropical longitude",
                  `${String(planet.tropicalLongitude)}°`,
                )}
                {technicalRow("Speed (Engine value)", String(planet.speed))}
                <div className="grid gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <dt className="text-muted-foreground">Retrograde</dt>
                  <dd className="sm:text-right">
                    <Badge>{planet.retrograde ? "Yes" : "No"}</Badge>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function technicalRow(label: string, value: string) {
  return (
    <div
      key={label}
      className="grid gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="[overflow-wrap:anywhere] font-mono tabular-nums sm:text-right">
        {value}
      </dd>
    </div>
  );
}
