import Link from "next/link";
import { DummyApiMessage } from "./dummy-api-message";
import { products } from "@/lib/products";

export default function Home() {
  return (
    // First home page demo
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js App!</h1>
      <p className="text-lg text-gray-600 mb-8">
        This is the updated home page of our Next.js application. Explore our
        products below and click on any product to see more details.
      </p>

      <DummyApiMessage />

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {products.map((product) => (
          <Link
            key={product.uniqueId}
            href={{
              pathname: `/products/${product.slug}`,
              query: {
                productId: product.uniqueId,
                source: "home-page",
                myName: "Samin", // Example of an additional query parameter
              },
            }}
            className="rounded-lg border border-gray-200 p-5 transition hover:border-gray-400 hover:shadow-sm"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="mt-2 text-gray-600">{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
