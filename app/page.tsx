import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  LoadingIndicator,
  Select,
  Separator,
  Textarea,
} from "@/components/ui";

export default function Home() {
  return (
    <main className="min-h-svh bg-background px-4 py-12 text-foreground sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-4xl space-y-10">
        <header
          aria-labelledby="playground-title"
          className="rounded-lg border border-l-4 border-border border-l-accent bg-surface p-6 shadow-sm sm:p-8"
        >
          <h1
            id="playground-title"
            className="text-heading-1 font-semibold tracking-tight text-primary"
          >
            BhaktiAstro Playground
          </h1>
          <p className="mt-3 text-body text-muted-foreground">
            Visual development environment for{" "}
            <code className="font-mono text-foreground">
              BhaktiAstro Engine
            </code>
          </p>
        </header>

        <section aria-labelledby="primitive-preview-title">
          <Card>
            <CardHeader>
              <CardTitle id="primitive-preview-title">
                UI Primitive Preview
              </CardTitle>
              <CardDescription>
                Project-owned, native-first controls using the semantic theme
                tokens.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <Button size="small">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button loading loadingLabel="Loading button preview">
                  Loading
                </Button>
              </div>

              <Separator />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="preview-input">Input label</Label>
                  <Input
                    id="preview-input"
                    placeholder="Native text input"
                    autoComplete="off"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preview-select">Select label</Label>
                  <Select id="preview-select" defaultValue="">
                    <option value="" disabled>
                      Choose an option
                    </option>
                    <option value="one">Option one</option>
                    <option value="two">Option two</option>
                  </Select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="preview-textarea">Textarea label</Label>
                  <Textarea
                    id="preview-textarea"
                    placeholder="Native multiline input"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2" aria-label="Badge variants">
                <Badge>Neutral</Badge>
                <Badge variant="information">Information</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
              </div>

              <Alert>
                <AlertTitle>Information status</AlertTitle>
                <AlertDescription>
                  Alert content includes visible text and never relies on color
                  alone.
                </AlertDescription>
              </Alert>

              <div className="flex items-center gap-3 text-muted-foreground">
                <LoadingIndicator label="Loading primitive preview" />
                <span className="text-body-small">Loading indicator</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
