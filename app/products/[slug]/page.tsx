import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/data";
import { ProductDetailView } from "@/components/ProductDetailView";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
          <div className="h-96 animate-pulse rounded-2xl bg-surface" />
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
