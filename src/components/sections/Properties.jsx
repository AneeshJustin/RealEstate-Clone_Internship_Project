import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Heart, MapPin, Search } from "lucide-react";
import { properties } from "../../data/siteData.jsx";
import GlassSurface from "../GlassSurface.jsx";
import { ScrollReveal, SectionTitle } from "../ui.jsx";

const FAVORITES_KEY = "re_favorites";

function readStoredIds(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Properties() {
  const types = useMemo(() => ["All", ...Array.from(new Set(properties.map((p) => p.type))).sort()], []);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [favorites, setFavorites] = useState(() => readStoredIds(FAVORITES_KEY));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return properties
      .filter((p) => (type === "All" ? true : p.type === type))
      .filter((p) => {
        if (!q) return true;
        return `${p.title} ${p.location} ${p.type}`.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        if (sortBy === "price_asc") return (a.priceValue ?? 0) - (b.priceValue ?? 0);
        if (sortBy === "price_desc") return (b.priceValue ?? 0) - (a.priceValue ?? 0);
        return (b.listedAt ?? "").localeCompare(a.listedAt ?? "");
      });
  }, [query, type, sortBy]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section id="properties" className="section section--cinematic">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Listings" title={'Find your next <span class="text-gold-bright">Kerala home</span>'}>
          Curated villas, apartments, and land across Trivandrum — verified listings, clear pricing.
        </SectionTitle>

        <ScrollReveal>
          <div className="listing-toolbar">
            <div className="listing-search">
              <Search size={17} className="listing-search__icon" aria-hidden />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="listing-search__input"
                placeholder="Search location or property..."
              />
            </div>
            <select className="listing-sort field" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          <div className="listing-filters">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                className={`listing-pill ${type === t ? "listing-pill--active" : ""}`}
                onClick={() => setType(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="listing-count">{filtered.length} properties available</p>
        </ScrollReveal>

        <div className="listing-grid">
          {!hydrated
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="listing-card listing-card--skeleton" />
              ))
            : filtered.map((property, index) => {
                const liked = favorites.includes(property.id);

                return (
                  <ScrollReveal key={property.id} delay={(index % 3) * 0.06} y={24}>
                    <GlassSurface className="listing-card">
                      <div className="listing-card__media">
                        <img src={property.image} alt={property.title} loading="lazy" />
                        <span className="listing-card__badge">{property.type}</span>
                        <button
                          type="button"
                          aria-label={liked ? "Remove from favorites" : "Save property"}
                          className={`listing-card__save ${liked ? "listing-card__save--active" : ""}`}
                          onClick={() => toggleFavorite(property.id)}
                        >
                          <Heart size={15} className={liked ? "fill-gold text-gold" : ""} />
                        </button>
                      </div>
                      <div className="listing-card__body">
                        <p className="listing-card__price">{property.price}</p>
                        <h3 className="listing-card__title font-serif">{property.title}</h3>
                        <p className="listing-card__location">
                          <MapPin size={14} />
                          {property.location}
                        </p>
                        <p className="listing-card__meta">{property.details.slice(0, 2).join(" · ")}</p>
                        <a href="#contact" className="btn-learn-more listing-card__cta">
                          Book viewing
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </GlassSurface>
                  </ScrollReveal>
                );
              })}
        </div>

        {!filtered.length && hydrated && (
          <p className="listing-empty">No properties match your search. Try a different filter.</p>
        )}
      </div>
    </section>
  );
}
