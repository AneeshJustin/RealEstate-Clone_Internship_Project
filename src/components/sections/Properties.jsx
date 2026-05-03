import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Heart, MapPin, Scale, Search, SlidersHorizontal, X } from "lucide-react";
import { properties } from "../../data/siteData.jsx";
import { SectionTitle } from "../ui.jsx";

const FAVORITES_KEY = "re_favorites";
const COMPARE_KEY = "re_compare";

function readStoredIds(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredIds(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export default function Properties() {
  const types = useMemo(() => Array.from(new Set(properties.map((p) => p.type))).sort(), []);

  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const [favorites, setFavorites] = useState(() => readStoredIds(FAVORITES_KEY));
  const [compare, setCompare] = useState(() => readStoredIds(COMPARE_KEY));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    writeStoredIds(FAVORITES_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    writeStoredIds(COMPARE_KEY, compare);
  }, [compare]);

  useEffect(() => {
    setPage(1);
  }, [query, type, minPrice, maxPrice, sortBy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    return properties
      .filter((p) => (type === "All" ? true : p.type === type))
      .filter((p) => {
        if (!q) return true;
        return `${p.title} ${p.location} ${p.type}`.toLowerCase().includes(q);
      })
      .filter((p) => (min == null ? true : (p.priceValue ?? 0) >= min))
      .filter((p) => (max == null ? true : (p.priceValue ?? 0) <= max))
      .sort((a, b) => {
        if (sortBy === "price_asc") return (a.priceValue ?? 0) - (b.priceValue ?? 0);
        if (sortBy === "price_desc") return (b.priceValue ?? 0) - (a.priceValue ?? 0);
        if (sortBy === "location") return a.location.localeCompare(b.location);
        return (b.listedAt ?? "").localeCompare(a.listedAt ?? "");
      });
  }, [query, type, minPrice, maxPrice, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const favoritesCount = favorites.length;
  const compareCount = compare.length;

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id) => {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const clearCompare = () => setCompare([]);

  const formatPriceHint = () => {
    if (!filtered.length) return "";
    const values = filtered.map((p) => p.priceValue ?? 0).filter(Boolean);
    if (!values.length) return "";
    return `Typical range: Rs ${(Math.min(...values) / 100000).toFixed(1)}L - Rs ${(Math.max(...values) / 10000000).toFixed(2)}Cr`;
  };

  return (
    <section id="properties" className="section">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle kicker="Featured Properties" title={'Premium <span class="text-gradient">Listings</span>'}>
          A front-end clone property grid with the same premium Kerala positioning and search-friendly categories.
        </SectionTitle>

        <div className="lux-card mb-10 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/20 bg-gold/10 text-gold">
                <SlidersHorizontal size={20} />
              </span>
              <div>
                <div className="font-serif text-2xl font-bold text-(--text)">Search & Filter</div>
                <div className="mt-1 text-sm text-(--muted-2)">
                  {filtered.length} results{favoritesCount ? ` · ${favoritesCount} saved` : ""}{compareCount ? ` · ${compareCount} compare` : ""}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {compareCount > 0 && (
                <button type="button" className="btn btn-ghost px-4 py-2" onClick={clearCompare}>
                  <X size={16} />
                  Clear compare
                </button>
              )}
              <a href="#contact" className="btn btn-primary px-5 py-2.5">
                Enquire now
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-2)">Keyword</label>
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--muted-2)" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} className="field pl-9" placeholder="Search by title, type, location..." />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-2)">Type</label>
              <select className="field" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="All">All</option>
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-2)">Min price (₹)</label>
              <input className="field" inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value.replace(/[^0-9]/g, ""))} placeholder="e.g. 5000000" />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-2)">Max price (₹)</label>
              <input className="field" inputMode="numeric" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value.replace(/[^0-9]/g, ""))} placeholder="e.g. 25000000" />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-(--muted-2) sm:max-w-[55%]">{formatPriceHint()}</div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-(--muted-2)">Sort</span>
              <select className="field w-full sm:w-60" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="location">Location</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {!hydrated
            ? Array.from({ length: 6 }).map((_, index) => (
                <article key={index} className="lux-card overflow-hidden p-0">
                  <div className="h-64 animate-pulse bg-(--skeleton)" />
                  <div className="space-y-3 p-6">
                    <div className="h-4 w-24 animate-pulse rounded bg-(--skeleton)" />
                    <div className="h-7 w-3/4 animate-pulse rounded bg-(--skeleton-2)" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-(--skeleton)" />
                    <div className="grid gap-2 pt-2">
                      <div className="h-4 w-full animate-pulse rounded bg-(--skeleton)" />
                      <div className="h-4 w-5/6 animate-pulse rounded bg-(--skeleton)" />
                      <div className="h-4 w-4/6 animate-pulse rounded bg-(--skeleton)" />
                    </div>
                  </div>
                </article>
              ))
            : paged.map((property) => {
                const liked = favorites.includes(property.id);
                const inCompare = compare.includes(property.id);
                const compareDisabled = !inCompare && compare.length >= 3;

                return (
                  <article key={property.id} className="lux-card overflow-hidden p-0">
                    <div className="relative h-64 overflow-hidden">
                      <img src={property.image} alt={property.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
                      <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-black">{property.type}</span>
                      <div className="absolute right-3 top-3 flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
                          className={`icon-btn h-10 w-10 ${liked ? "border-gold/30 bg-gold/10" : ""}`}
                          onClick={() => toggleFavorite(property.id)}
                        >
                          <Heart size={16} className={liked ? "fill-gold text-gold" : "text-(--text)"} />
                        </button>
                        <button
                          type="button"
                          aria-label={inCompare ? "Remove from compare" : "Add to compare"}
                          className={`icon-btn h-10 w-10 ${inCompare ? "border-gold/30 bg-gold/10" : ""} ${compareDisabled ? "opacity-40" : ""}`}
                          onClick={() => (compareDisabled ? null : toggleCompare(property.id))}
                        >
                          <Scale size={16} className={inCompare ? "text-gold" : "text-(--text)"} />
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-sm font-bold text-gold">{property.price}</div>
                      <h3 className="mt-2 font-serif text-2xl font-bold text-(--text)">{property.title}</h3>
                      <p className="mt-2 flex items-center gap-2 text-sm text-(--muted-2)">
                        <MapPin size={16} />
                        {property.location}
                      </p>
                      <div className="mt-5 grid gap-2">
                        {property.details.map((detail) => (
                          <span key={detail} className="flex items-center gap-2 text-sm text-(--muted)">
                            <CheckCircle2 size={15} className="text-gold" />
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-sm text-(--muted-2)">
            Page {page} of {pageCount}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-ghost px-4 py-2" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
              Previous
            </button>
            <button
              type="button"
              className="btn btn-ghost px-4 py-2"
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              disabled={page === pageCount}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
