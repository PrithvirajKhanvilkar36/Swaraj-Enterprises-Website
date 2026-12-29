import { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, RotateCcw } from 'lucide-react';
import {
  BRAND_FILTERS,
  PRICE_FILTERS,
  PRODUCTS,
  buildWhatsAppUrl,
  type PriceRangeKey,
  type ProductItem,
} from '../data/storeConfig';
import { ProductMedia } from './ProductMedia';
import { ScrollReveal } from './ScrollReveal';

type CategoryTab = 'all' | 'smartphone' | 'accessory';

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  if (range === 'under-15k') return price < 15000;
  if (range === '15k-35k') return price >= 15000 && price <= 35000;
  if (range === 'above-35k') return price > 35000;
  return true;
}

function createProductWhatsAppMessage(item: ProductItem): string {
  const extra = item.whatsappNote ? ` ${item.whatsappNote}` : '';
  return `Hello Swara Enterprises, I am interested in "${item.name}" (${item.priceLabel}). Please share availability, latest offer, and exchange details.${extra}`;
}

export function ProductsSection() {
  const [categoryTab, setCategoryTab] = useState<CategoryTab>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedPrice, setSelectedPrice] = useState<PriceRangeKey>('all');

  const showSmartphoneFilters = categoryTab !== 'accessory';

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      if (categoryTab !== 'all' && item.category !== categoryTab) {
        return false;
      }

      // Brand and price filters refine smartphone choices when active
      if (item.category === 'smartphone') {
        if (selectedBrand !== 'All' && item.brand !== selectedBrand) {
          return false;
        }
        if (!matchesPriceRange(item.price, selectedPrice)) {
          return false;
        }
      } else if (selectedBrand !== 'All' || selectedPrice !== 'all') {
        // When user narrows by phone brand or price, hide unrelated accessories
        return false;
      }

      return true;
    });
  }, [categoryTab, selectedBrand, selectedPrice]);

  const hasActiveFilters =
    categoryTab !== 'all' || selectedBrand !== 'All' || selectedPrice !== 'all';

  function resetFilters() {
    setCategoryTab('all');
    setSelectedBrand('All');
    setSelectedPrice('all');
  }

  const preorderWhatsAppUrl = buildWhatsAppUrl(
    'Hello Swara Enterprises, I want to pre-order an upcoming smartphone model. Please share available launch models and booking details.'
  );

  return (
    <section id="products" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-700">Featured Catalog</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Smartphones &amp; Original Accessories
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Browse popular models kept in store. Prices are indicative—tap WhatsApp on any item
                for today’s store price, exchange quote, and ready stock.
              </p>
            </div>

            {/* Category Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter by product category"
              className="inline-flex w-full items-center gap-1 rounded-xl bg-slate-100 p-1 sm:w-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Items' },
                  { id: 'smartphone', label: 'Smartphones' },
                  { id: 'accessory', label: 'Accessories' },
                ] as const
              ).map((tab) => {
                const active = categoryTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setCategoryTab(tab.id);
                      if (tab.id === 'accessory') {
                        setSelectedBrand('All');
                        setSelectedPrice('all');
                      }
                    }}
                    className={`min-h-[40px] flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-initial ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brand & Price Filters */}
          {showSmartphoneFilters && (
            <div className="mt-7 flex flex-col gap-4 border-y border-slate-200 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2" aria-label="Filter by brand">
                <span className="mr-1 text-xs font-medium text-slate-500">Brand:</span>
                {BRAND_FILTERS.map((brand) => {
                  const active = selectedBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2" aria-label="Filter by price range">
                <label htmlFor="price-filter" className="text-xs font-medium text-slate-500">
                  Price:
                </label>
                <select
                  id="price-filter"
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value as PriceRangeKey)}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400"
                >
                  {PRICE_FILTERS.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </ScrollReveal>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <ProductMedia
                  src={item.image}
                  alt={item.imageAlt ?? `${item.name} available at Swara Enterprises`}
                  title={item.name}
                  brand={item.brand}
                  category={item.category}
                  visualCode={item.visualCode}
                  accentTone={item.accentTone}
                  className="aspect-[4/3]"
                />

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-slate-500">
                    {item.brand}
                    <span aria-hidden="true"> · </span>
                    {item.category === 'smartphone' ? 'Smartphone' : item.accessoryType ?? 'Accessory'}
                  </p>

                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-slate-950">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 text-sm text-slate-600">{item.specLine}</p>

                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline justify-between gap-2 border-t border-slate-100 pt-4">
                      <span className="font-display text-lg font-bold text-slate-950 tabular-nums">
                        {item.priceLabel}
                      </span>
                      <span className="text-xs font-medium text-slate-500 text-right">
                        {item.availability}
                      </span>
                    </div>

                    <a
                      href={buildWhatsAppUrl(createProductWhatsAppMessage(item))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
            <p className="font-display text-xl font-semibold text-slate-900">
              No matching models in this filter
            </p>
            <p className="mt-2 text-sm text-slate-600">
              We stock more variants and colors inside our Sawarde showroom. Reset filters or ask us
              directly on WhatsApp.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              )}
              <a
                href={buildWhatsAppUrl(
                  `Hello Swara Enterprises, I am looking for a ${selectedBrand !== 'All' ? selectedBrand + ' ' : ''}smartphone. Could you share available options?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-800"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* Pre-Order Latest Models Banner */}
        <ScrollReveal className="mt-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 px-6 py-8 text-white sm:px-8 sm:py-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-300">Upcoming Launches</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Pre-Order Latest Models in Sawarde
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Looking for a newly launched flagship or a specific storage color? Reserve early
                with Swara Enterprises for priority stock and pick up your sealed box right near
                Dervan Fata.
              </p>
            </div>

            <a
              href={preorderWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-50 whitespace-nowrap shrink-0"
            >
              <span>Pre-Order on WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
