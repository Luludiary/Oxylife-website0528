"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SingleProductCover } from "./SingleProductCover";
import { singleProductCovers } from "./singleProductCovers";

function pageHref(categorySlug, page) {
  const basePath = `/products/${categorySlug}`;
  return page === 1 ? basePath : `${basePath}?page=${page}`;
}

export function CategoryProductGrid({
  products, pageSize,
  categorySlug,
  currentPage,
  totalPages,
}) {

  const [search, setSearch] = useState("");
  const [capacity, setCapacity] = useState("");
  const capacities = [...new Set(products.map(p => p.capacities).filter(Boolean))];
  const term = search.trim().toLowerCase().replace(/\s+/g, "");
  const filtering = term || capacity;
  const visible = filtering ? products.filter(p =>
    (!capacity || p.capacities === capacity) &&
    [p.sku, p.title, p.capacities, p.primaryKeyword].join(" ").toLowerCase().replace(/\s+/g, "").includes(term)
  ) : products.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <>
      <div className="model-tools">
        <input type="search" aria-label="Search models" placeholder="Search by model, name or size" value={search} onChange={e => setSearch(e.target.value)} />
        <select aria-label="Filter by capacity" value={capacity} onChange={e => setCapacity(e.target.value)}>
          <option value="">All capacities</option>
          {capacities.map(c => <option key={c}>{c}</option>)}
        </select>
        <span role="status">{filtering ? visible.length : products.length} models</span>
        {filtering && <button onClick={() => { setSearch(""); setCapacity(""); }}>Clear filters</button>}
      </div>
      {!visible.length && <p>No matching models. Try a different size or model number.</p>}
      <div className="category-product-grid" id="category-product-grid">
        {visible.map((product) => {
          const cover = singleProductCovers[product.slug];
          return (
            <Link
              className="category-product-card"
              href={`/products/${product.slug}`}
              key={product.slug}
            >
              <div className="category-product-image">
                {cover ? (
                  <SingleProductCover cover={cover} />
                ) : (
                  <Image
                    src={product.image}
                    alt={product.primaryKeyword || product.title}
                    width={520}
                    height={520}
                    sizes="(max-width: 640px) 92vw, (max-width: 980px) 45vw, 24vw"
                    quality={86}
                  />
                )}
              </div>
              <h2>{product.title}</h2>
              <p>{product.sku && product.sku + " · "}{product.capacities}</p>
            </Link>
          );
        })}
      </div>
      {!filtering && totalPages > 1 ? (
        <nav className="category-pagination" aria-label="Product pages">
          {currentPage > 1 ? (
            <Link
              className="category-page-link is-wide"
              href={pageHref(categorySlug, currentPage - 1)}
              rel="prev"
            >
              Previous
            </Link>
          ) : null}
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <Link
                aria-current={page === currentPage ? "page" : undefined}
                className={`category-page-link${page === currentPage ? " is-active" : ""}`}
                href={pageHref(categorySlug, page)}
                key={page}
              >
                {page}
              </Link>
            ),
          )}
          {currentPage < totalPages ? (
            <Link
              className="category-page-link is-wide"
              href={pageHref(categorySlug, currentPage + 1)}
              rel="next"
            >
              Next
            </Link>
          ) : null}
        </nav>
      ) : null}
    </>
  );
}
