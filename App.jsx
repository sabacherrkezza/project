import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './counter.jsx';
import FilterPanel from './react.jsx';
import DetailsModal from './details.jsx';
import Loader from './function.jsx';

const SUPABASE_URL = 'https://bnpisqvplihdrnqogmbf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_PifCzBKtlJpqQXwy73LhKQ_JyAyqj1S';

export default function App() {
  const [cars, setCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeSection, setActiveSection] = useState('#home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCar, setSelectedCar] = useState(null);

  const loadCars = async () => {
    try {
      setIsLoading(true);
      setError(null);

      if (!window.supabase) {
        throw new Error('Supabase კლიენტი ვერ ჩაიტვირთა.');
      }

      const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      const { data, error: fetchError } = await supabaseClient
        .from('cars')
        .select('*')
        .eq('is_published', true)
        .order('id', { ascending: true });

      if (fetchError) {
        throw new Error(fetchError.message || 'მონაცემების წამოღება ვერ მოხერხდა.');
      }

      setCars(data || []);
    } catch (err) {
      console.error('Error fetching cars:', err);
      setError(err.message || 'დაფიქსირდა შეცდომა მონაცემების ჩატვირთვისას.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  // მარკების სია მიღებული მონაცემებიდან
  const categories = useMemo(() => {
    const uniqueBrands = Array.from(new Set(cars.map((car) => car.brand).filter(Boolean)));
    return uniqueBrands.length > 0 ? uniqueBrands : undefined;
  }, [cars]);

  // მაქსიმალური ფასის ზღვარი სლაიდერისთვის
  const priceLimit = useMemo(() => {
    const highest = cars.reduce((max, car) => {
      const price = Number(car.price);
      return Number.isNaN(price) ? max : Math.max(max, price);
    }, 0);
    return Math.max(150000, Math.ceil(highest / 10000) * 10000);
  }, [cars]);

  // გაფილტრული ავტომობილები
  const filteredCars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const min = minPrice === '' ? null : Number(minPrice);
    const max = maxPrice === '' ? null : Number(maxPrice);

    return cars.filter((car) => {
      const brand = car.brand ?? '';
      const model = car.model ?? '';
      const price = Number(car.price);

      const matchesCategory = !selectedCategory || brand === selectedCategory;
      const matchesMin = min === null || Number.isNaN(min) || price >= min;
      const matchesMax = max === null || Number.isNaN(max) || price <= max;
      const matchesSearch =
        !query || `${brand} ${model}`.toLowerCase().includes(query);

      return matchesCategory && matchesMin && matchesMax && matchesSearch;
    });
  }, [cars, searchQuery, selectedCategory, minPrice, maxPrice]);

  const handleResetFilters = () => {
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSearchQuery('');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const carsSection = document.getElementById('cars');
    if (carsSection) {
      carsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* ნავიგაციის ზოლი */}
      <Navbar
        logoText="Auto"
        logoAccent="Zone"
        activeHref={activeSection}
        onLinkClick={setActiveSection}
      />

      {/* Hero სექცია ძებნით */}
      <section
        id="home"
        className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            იპოვე შენი შემდეგი ავტომობილი
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            შეარჩიე საუკეთესო ავტომობილი საუკეთესო ფასად
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 max-w-xl mx-auto"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="მარკა ან მოდელი..."
              aria-label="ავტომობილის ძებნა"
              className="flex-1 px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold text-white transition active:scale-95"
            >
              ძებნა
            </button>
          </form>
        </div>
      </section>

      {/* მთავარი კონტენტი: ფილტრაცია + ბარათები */}
      <main id="cars" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <h2 className="text-2xl font-bold text-slate-800">ჩვენი ავტომობილები</h2>
          {!isLoading && !error && (
            <span className="text-sm text-slate-500">
              ნაპოვნია: <strong className="text-slate-800">{filteredCars.length}</strong> ავტომობილი
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* ფილტრაციის პანელი */}
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              minPrice={minPrice}
              onMinPriceChange={setMinPrice}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              priceLimit={priceLimit}
              onReset={handleResetFilters}
            />
          </div>

          {/* ავტომობილების სია / Loader / Error */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <Loader message="ავტომობილები იტვირთება..." showCards={true} cardCount={6} />
            ) : error ? (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center space-y-3">
                <p className="text-rose-700 font-semibold">{error}</p>
                <button
                  type="button"
                  onClick={loadCars}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition"
                >
                  თავიდან ცდა
                </button>
              </div>
            ) : filteredCars.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                <p className="text-slate-600 font-medium">მანქანა ვერ მოიძებნა.</p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
                >
                  ფილტრების გასუფთავება
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCars.map((car) => {
                  const brand = car.brand ?? '';
                  const model = car.model ?? '';
                  const year = car.year ?? '';
                  const price = Number(car.price ?? 0).toLocaleString();
                  const imageSrc = car.image_url || car.image || '';

                  return (
                    <article
                      key={car.id}
                      onClick={() => setSelectedCar(car)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCar(car);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex flex-col"
                    >
                      <div className="h-48 w-full bg-slate-100 overflow-hidden">
                        {imageSrc ? (
                          <img
                            src={imageSrc}
                            alt={`${brand} ${model}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                            სურათი არ არის
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full mb-2">
                            {brand}
                          </span>
                          <h3 className="text-lg font-bold text-slate-900">
                            {brand} {model}
                          </h3>
                          {year && (
                            <p className="text-sm text-slate-500 mt-1">
                              გამოშვების წელი: {year}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xl font-extrabold text-blue-600">
                            ${price}
                          </span>
                          <span className="text-xs font-semibold text-slate-600 group-hover:text-blue-600 transition">
                            დეტალურად →
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* დეტალების მოდალური ფანჯარა */}
      <DetailsModal item={selectedCar} onClose={() => setSelectedCar(null)} />

      {/* Footer */}
      <footer id="about" className="bg-slate-900 text-slate-300 text-center py-8 px-4 space-y-2">
        <h2 className="text-xl font-bold text-white">
          Auto<span className="text-blue-500">Zone</span>
        </h2>
        <p className="text-sm">შენი ავტომობილის საძიებო სივრცე.</p>
        <p className="text-xs text-slate-500">© 2026 AutoZone</p>
      </footer>
    </div>
  );
}

