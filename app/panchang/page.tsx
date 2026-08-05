import type { Metadata } from "next";

import { PanchangPage } from "@/components/panchang";

export const metadata: Metadata = {
  title: "Panchang Calculator — BhaktiAstro Playground",
  description:
    "Calculate a technical Panchang result using date, coordinates, and a fixed UTC offset.",
};

export default function Page() {
  return <PanchangPage />;
}
