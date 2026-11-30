import React from "react";
import type { Metadata } from "next";
import { LANDING_PAGES } from "@/data/seoContent";
import LandingPageTemplate, {
  buildLandingMetadata,
} from "@/components/LandingPageTemplate";

const pageData = LANDING_PAGES["certificates"];

export const metadata: Metadata = buildLandingMetadata(pageData);

export default function CertificatesPage() {
  return <LandingPageTemplate data={pageData} />;
}
