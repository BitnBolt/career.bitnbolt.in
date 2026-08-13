import { Suspense } from "react";
import { InternshipProgram } from "@/components/internships/internship-program";
import { InternshipProgramSkeleton } from "@/components/skeletons/InternshipProgramSkeleton";
import { PageHero } from "@/components/page-hero";
import { pageImages } from "@/lib/page-images";

export const metadata = {
  title: "Internship programs",
  description:
    "Browse and apply for engineering internships at BitnBolt — embedded systems, firmware, hardware, IoT platform, and software.",
};

export default function InternshipsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Internships"
        title="Engineering internship programs"
        description="Track-based internships in embedded systems, firmware, hardware, IoT platform, and software — built around live BitnBolt product work."
        image={pageImages.internshipsBanner}
      />
      <Suspense
        fallback={
          <InternshipProgramSkeleton showTitle={false} applyMode="inline" />
        }
      >
        <InternshipProgram applyMode="inline" showTitle={false} />
      </Suspense>
    </main>
  );
}
