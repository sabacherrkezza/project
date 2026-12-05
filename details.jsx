import React, { useEffect } from 'react';

/**
 * DetailsModal - დეტალების მოდალური ფანჯარა.
 * იხსნება არჩეული ელემენტის (item) გადმოცემისას, აჩვენებს სრულ ინფორმაციას
 * და იხურება ღილაკზე დაჭერით, ფონზე დაკლიკებით ან Escape კლავიშით.
 */
export default function DetailsModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // Cleanup: ვხსნით event listener-ს და ვაბრუნებთ სქროლს მოდალის დახურვისას
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const title =
    item.title ||
    item.name ||
    [item.brand, item.model].filter(Boolean).join(' ') ||
    'დეტალური ინფორმაცია';
  const imageSrc = item.image_url || item.image || '';
  const category = item.category || item.brand || '';
  const parsedPrice = Number(item.price);
  const hasPrice =
    item.price !== undefined &&
    item.price !== null &&
    item.price !== '' &&
    !Number.isNaN(parsedPrice);
  const formattedPrice = hasPrice ? `$${parsedPrice.toLocaleString()}` : null;

  const parsedMileage = Number(item.mileage);
  const hasMileage =
    item.mileage !== undefined &&
    item.mileage !== null &&
    item.mileage !== '' &&
    !Number.isNaN(parsedMileage);

  const infoRows = [
    item.brand && { label: 'მარკა', value: item.brand },
    item.model && { label: 'მოდელი', value: item.model },
    item.year && { label: 'გამოშვების წელი', value: item.year },
    category && !item.brand && { label: 'კატეგორია', value: category },
    item.fuel && { label: 'საწვავი', value: item.fuel },
    item.transmission && { label: 'გადაცემათა კოლოფი', value: item.transmission },
    hasMileage && { label: 'გარბენი', value: `${parsedMileage.toLocaleString()} კმ` },
  ].filter(Boolean);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="details-modal-title"
      onClick={() => onClose?.()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
      >
        {/* ზედა დახურვის ღილაკი */}
        <button
          type="button"
          onClick={() => onClose?.()}
          aria-label="მოდალის დახურვა"
          className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* სურათი */}
        {imageSrc && (
          <div className="w-full h-56 sm:h-72 bg-slate-100 overflow-hidden">
            <img
              src={imageSrc}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* შიგთავსი */}
        <div className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="space-y-1">
              {category && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                  {category}
                </span>
              )}
              <h2 id="details-modal-title" className="text-2xl font-bold text-slate-900">
                {title}
              </h2>
            </div>

            {formattedPrice && (
              <div className="text-2xl font-extrabold text-blue-600 shrink-0">
                {formattedPrice}
              </div>
            )}
          </div>

          {/* მახასიათებლების ბადე */}
          {infoRows.length > 0 && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 rounded-xl p-4 border border-slate-100">
              {infoRows.map((row) => (
                <div key={row.label} className="flex items-center justify-between sm:block">
                  <dt className="text-xs font-medium text-slate-500">{row.label}</dt>
                  <dd className="text-sm font-semibold text-slate-800">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* აღწერა */}
          {item.description && (
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-slate-700">აღწერა</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          )}

          {/* ქვედა დახურვის ღილაკი */}
          <div className="pt-2 flex justify-end border-t border-slate-100">
            <button
              type="button"
              onClick={() => onClose?.()}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:scale-95 transition"
            >
              დახურვა
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
