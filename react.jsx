import React from 'react';

const DEFAULT_CATEGORIES = [
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Toyota',
  'Porsche',
  'Tesla',
];

/**
 * FilterPanel - ფილტრაციის პანელი კატეგორიებისა და ფასის მიხედვით.
 * იყენებს Controlled Inputs მიდგომას: მდგომარეობა იმართება მშობელ კომპონენტში (Props-ების საშუალებით).
 */
export default function FilterPanel({
  categories = DEFAULT_CATEGORIES,
  selectedCategory = '',
  onCategoryChange,
  minPrice = '',
  onMinPriceChange,
  maxPrice = '',
  onMaxPriceChange,
  priceLimit = 150000,
  onReset,
}) {
  const hasActiveFilters = Boolean(selectedCategory || minPrice !== '' || maxPrice !== '');
  const parsedMax = Number(maxPrice);
  const sliderValue =
    maxPrice === '' || Number.isNaN(parsedMax)
      ? priceLimit
      : Math.max(0, Math.min(parsedMax, priceLimit));
  const categoryOptions = ['', ...categories.filter((c) => c && c !== 'ყველა')];

  const handlePriceInputChange = (setter) => (e) => {
    const raw = e.target.value;
    if (raw === '' || Number(raw) >= 0) {
      setter?.(raw);
    }
  };

  return (
    <aside
      aria-label="ფილტრაციის პანელი"
      className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-6"
    >
      {/* სათაური და ფილტრების გასუფთავება */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-lg font-bold text-slate-800">ფილტრაცია</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => onReset?.()}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline transition"
          >
            გასუფთავება
          </button>
        )}
      </div>

      {/* კატეგორიების ფილტრი */}
      <div className="space-y-2.5">
        <span className="block text-sm font-semibold text-slate-700">კატეგორია</span>
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((category) => {
            const isSelected = selectedCategory === category;
            const label = category === '' ? 'ყველა' : category;

            return (
              <button
                key={label}
                type="button"
                onClick={() => onCategoryChange?.(category)}
                aria-pressed={isSelected}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ფასის დიაპაზონის ფილტრი */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">ფასი ($)</span>
          <span className="text-xs font-medium text-slate-500">
            {minPrice !== '' ? `$${Number(minPrice).toLocaleString()}` : '$0'} —{' '}
            {maxPrice !== '' ? `$${Number(maxPrice).toLocaleString()}` : `$${priceLimit.toLocaleString()}+`}
          </span>
        </div>

        {/* მინიმალური და მაქსიმალური ფასის ველები */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="filter-min-price" className="block text-xs text-slate-500 mb-1">
              მინ. ფასი
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              value={minPrice}
              onChange={handlePriceInputChange(onMinPriceChange)}
              placeholder="0"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="filter-max-price" className="block text-xs text-slate-500 mb-1">
              მაქს. ფასი
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              value={maxPrice}
              onChange={handlePriceInputChange(onMaxPriceChange)}
              placeholder={String(priceLimit)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* მაქსიმალური ფასის სლაიდერი */}
        <div>
          <input
            type="range"
            min={0}
            max={priceLimit}
            step={500}
            value={sliderValue}
            onChange={(e) => onMaxPriceChange?.(e.target.value)}
            aria-label="მაქსიმალური ფასის სლაიდერი"
            className="w-full accent-blue-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>$0</span>
            <span>${priceLimit.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
