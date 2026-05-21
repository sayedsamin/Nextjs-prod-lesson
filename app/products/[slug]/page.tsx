import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    productId?: string;
    source?: string;
    myName?: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: `${product.name} costs ${product.price}.`,
  };
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const { slug } = await params;
  const { productId, source, myName } = await searchParams;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl rounded-lg border border-gray-200 p-8">
        <Link href="/" className="text-sm text-gray-600 hover:text-gray-950">
          Back to products sent by {myName ?? "unknown"}
        </Link>

        <p className="mt-8 text-sm uppercase tracking-wide text-gray-500">
          {product.uniqueId}
        </p>
        <h1 className="mt-2 text-4xl font-bold">{product.name}</h1>
        <p className="mt-4 text-2xl text-gray-700">{product.price}</p>

        <div className="mt-8 space-y-2 rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
          <p>
            <span className="font-medium text-gray-950">Slug:</span> {slug}
          </p>
          <p>
            <span className="font-medium text-gray-950">Product ID:</span>{" "}
            {productId ?? "No productId query param sent"}
          </p>
          <p>
            <span className="font-medium text-gray-950">Source:</span>{" "}
            {source ?? "No source query param sent"}
          </p>
        </div>
      </div>
    </main>
  );
}
