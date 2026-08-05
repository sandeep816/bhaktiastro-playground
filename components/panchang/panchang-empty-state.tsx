import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";

export function PanchangEmptyState() {
  return (
    <Card>
      <CardHeader>
        <CardTitle id="panchang-result-heading" tabIndex={-1}>
          Panchang result
        </CardTitle>
        <CardDescription>No calculation has run yet.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p>
          Enter an explicit date, coordinates, and numeric UTC offset to
          calculate a Panchang result.
        </p>
        <p className="text-body-small text-muted-foreground">
          This calculator accepts a fixed UTC offset only. It does not resolve
          named time zones or daylight-saving rules.
        </p>
      </CardContent>
    </Card>
  );
}
