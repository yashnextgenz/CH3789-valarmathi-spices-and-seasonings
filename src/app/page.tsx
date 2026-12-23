import React, { Suspense } from "react";
import {
  HeroSection,
  IntroducingVssSection,
  OurProcessSection,
  ProductCollectionSection,
  SpecificationsSection,
  WhoWeServeSection,
} from "@/components/HomeSections";
import { BulkCtaBanner } from "@/components/BulkCtaBanner";
import { EnquiryForm } from "@/components/EnquiryForm";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroducingVssSection />
      <ProductCollectionSection />
      <SpecificationsSection />
      <OurProcessSection />
      <WhoWeServeSection />
      <BulkCtaBanner />
      <Suspense fallback={null}>
        <EnquiryForm />
      </Suspense>
    </>
  );
}
