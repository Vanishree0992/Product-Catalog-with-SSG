import Link from "next/link";
import Head from "next/head";
import { products } from "../../data/products";

export default function ProductsPage({ products }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Head>
        <title>Product Catalog</title>
        <meta
          name="description"
          content="Static product catalog generated with SSG in Next.js"
        />
      </Head>

      <h1 className="text-4xl font-bold text-center mb-10 text-indigo-600">🛒 Product Catalog</h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              <h2 className="text-2xl font-semibold mb-2 text-indigo-700">{product.name}</h2>
              <p className="text-gray-700 mb-2">${product.price}</p>
              <p className="text-gray-500 text-sm line-clamp-2">{product.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  return {
    props: { products },
  };
}
