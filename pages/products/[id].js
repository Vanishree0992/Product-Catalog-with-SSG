import { products } from "../../data/products";
import Head from "next/head";
import Link from "next/link";

export default function ProductDetail({ product }) {
  if (!product) return <p>Product not found!</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Head>
        <title>{product.name}</title>
        <meta name="description" content={product.description} />
      </Head>

      <h1 className="text-3xl font-bold mb-4 text-indigo-600">{product.name}</h1>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <p className="text-xl font-semibold mb-6">${product.price}</p>

      <Link href="/products">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
          ← Back to Catalog
        </button>
      </Link>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = products.map((p) => ({ params: { id: p.id } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = products.find((p) => p.id === params.id);
  return { props: { product } };
}
