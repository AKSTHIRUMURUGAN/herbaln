import { Suspense } from "react";
import type { Metadata } from "next";
import { RealProofView } from "@/components/RealProofView";

export const metadata: Metadata = {
  title: "Real Proof — Customer Stories, Videos & Reviews | Herbal N",
  description:
    "Watch the 28-day customer video journey, browse real customer-shared photos, and read verified Natural Slim Care reviews before you decide.",
};

export default function RealProofPage() {
  return (
    <Suspense fallback={null}>
      <RealProofView />
    </Suspense>
  );
}
