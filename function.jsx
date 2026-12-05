import React from 'react';

/**
 * Loader - ჩატვირთვის ინდიკატორი მოძრავი წრითა (Spinner) და ანიმაციური ბარათებით (Skeleton Cards).
 * გამოიყენება მონაცემების API-დან წამოღების მოლოდინისას (isLoading === true).
 */
export default function Loader({
    message = 'მონაცემები იტვირთება...',
    showCards = true,
    cardCount = 3,
    fullScreen = false,
}) {
    const safeCount = Math.max(0, Number(cardCount) || 0);
    const placeholders = Array.from({ length: safeCount }, (_, index) => index);

    const containerClasses = fullScreen
        ? 'fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/75 backdrop-blur-sm p-6'
        : 'w-full py-10 px-4 flex flex-col items-center justify-center space-y-8';

    const cardSurfaceClasses = fullScreen
        ? 'bg-slate-900/90 border-slate-800'
        : 'bg-white border-slate-200';

    const skeletonBlockClasses = fullScreen ? 'bg-slate-800' : 'bg-slate-200';

    return (
        <div role="status" aria-live="polite" aria-busy="true" className={containerClasses}>
            {/* მოძრავი წრის ანიმაციური ბარათი */}
            <div
                className={`flex flex-col items-center gap-4 px-8 py-6 rounded-2xl border shadow-sm ${cardSurfaceClasses}`}
            >
                <div className="relative flex items-center justify-center w-14 h-14">
                    <span className="absolute inset-0 rounded-full border-4 border-blue-500/20" />
                    <span className="w-14 h-14 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-500 animate-spin" />
                </div>

                {message && (
                    <p
                        className={`text-sm font-semibold tracking-wide animate-pulse ${fullScreen ? 'text-slate-100' : 'text-slate-700'
                            }`}
                    >
                        {message}
                    </p>
                )}
            </div>

            {/* ანიმაციური Skeleton ბარათები */}
            {showCards && !fullScreen && placeholders.length > 0 && (
                <div
                    aria-hidden="true"
                    className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {placeholders.map((item) => (
                        <div
                            key={item}
                            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-pulse"
                        >
                            <div className={`h-44 w-full ${skeletonBlockClasses}`} />
                            <div className="p-5 space-y-3">
                                <div className={`h-3 w-20 rounded-full ${skeletonBlockClasses}`} />
                                <div className={`h-5 w-3/4 rounded-lg ${skeletonBlockClasses}`} />
                                <div className={`h-4 w-1/2 rounded-lg ${skeletonBlockClasses}`} />
                                <div className="pt-2 flex items-center justify-between">
                                    <div className={`h-6 w-24 rounded-lg ${skeletonBlockClasses}`} />
                                    <div className={`h-8 w-20 rounded-xl ${skeletonBlockClasses}`} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

