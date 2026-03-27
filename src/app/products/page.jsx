"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/app/components/ProductCard";
import SearchBar from "@/app/components/SearchBar";
import { getProducts } from "@/app/services/productService";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  function getFallbackImage(product) {
    const title = product.name ?? "Product";
    const encodedTitle = encodeURIComponent(title);

    return `https://kfourgroup.com.kh/wp-content/uploads/2023/12/JBLT670NC-BLK.webp`;
  }

  useEffect(() => {
    async function fetchData() {
        const data = await getProducts();
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
    }
    fetchData();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div >
      <main className="px-6 py-8 ">
        <div className="mb-8 flex flex gap-4 justify-between">
          <div>
            <h1 className="mt-2 text-4xl font-black  text-slate-900">
              List of All Products
            </h1>
          </div>

          <SearchBar value={search} onChange={setSearch} />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 ">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-[31rem] rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.04)]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.productId}
                title={product.name}
                price={product.price}
                image={product.imageUrl ?? getFallbackImage(product)}
                description={product.description}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
