/**
 * ========================================================
 * 🌟 მოტივაცია და დისციპლინა — ყოველდღიური შთაგონება
 * ========================================================
 * ეს სკრიპტი მართავს აპლიკაციის ლოგიკას:
 * 1. საჯარო API-დან ციტატების წამოღებას (async/await, fetch)
 * 2. ლოკალური ციტატების კოლექციასა და კატეგორიების ფილტრაციას
 * 3. DOM მანიპულაციას (createElement, appendChild, textContent)
 * 4. ფავორიტების შენახვას localStorage-ში
 * 5. მოვლენების დამმუშავებლებს (addEventListener)
 */

// 24 ქართული ციტატის კოლექცია მოტივაციის, დისციპლინისა და ნებისყოფის თემებზე
const QUOTES_DATA = [
    {
        id: 1,
        text: "დისციპლინა არის ხიდი მიზნებსა და მათ მიღწევას შორის.",
        author: "ჯიმ რონი",
        category: "დისციპლინა"
    },
    {
        id: 2,
        text: "მოტივაცია გეხმარება საქმის დაწყებაში, ჩვევა და დისციპლინა კი გაგრძელებაში.",
        author: "ჯიმ რაიანი",
        category: "დისციპლინა"
    },
    {
        id: 3,
        text: "ნუ დაელოდები იდეალურ მომენტს. აიღე მომენტი და თავად აქციე იგი იდეალურად.",
        author: "ხალხური სიბრძნე",
        category: "მოტივაცია"
    },
    {
        id: 4,
        text: "წარმატება არ არის შემთხვევითობა. ეს არის შრომა, შეუპოვრობა, სწავლა და საკუთარი საქმის სიყვარული.",
        author: "პელე",
        category: "ნებისყოფა"
    },
    {
        id: 5,
        text: "თვითდისციპლინა იწყება საკუთარი ფიქრების მართვით. თუ ვერ აკონტროლებ ფიქრებს, ვერ გააკონტროლებ ქმედებებს.",
        author: "ნაპოლეონ ჰილი",
        category: "დისციპლინა"
    },
    {
        id: 6,
        text: "პატარა, ყოველდღიური ნაბიჯები დროთა განმავლობაში წარმოუდგენელ შედეგებს ქმნის.",
        author: "ჯეიმს ქლირი",
        category: "დისციპლინა"
    },
    {
        id: 7,
        text: "ერთადერთი ადამიანი, ვისაც უნდა აჯობო, არის ის, ვინც გუშინ იყავი.",
        author: "უცნობი ავტორი",
        category: "მოტივაცია"
    },
    {
        id: 8,
        text: "ნებისყოფა კუნთს ჰგავს: რაც უფრო ხშირად ავარჯიშებ მას, მით უფრო ძლიერი ხდება.",
        author: "როი ბაუმეისტერი",
        category: "ნებისყოფა"
    },
    {
        id: 9,
        text: "ყველამ უნდა ავირჩიოთ ორი ტკივილიდან ერთ-ერთი: დისციპლინის ტკივილი ან სინანულის ტკივილი.",
        author: "ჯიმ რონი",
        category: "დისციპლინა"
    },
    {
        id: 10,
        text: "მომავალი ეკუთვნის მათ, ვისაც სჯერა საკუთარი ოცნებების სილამაზისა და მზადაა მათთვის იშრომოს.",
        author: "ელეონორ რუზველტი",
        category: "მოტივაცია"
    },
    {
        id: 11,
        text: "ძალა ფიზიკური შესაძლებლობებიდან არ მოდის. ის გაუტეხელი ნებისყოფიდან იბადება.",
        author: "მაჰათმა განდი",
        category: "ნებისყოფა"
    },
    {
        id: 12,
        text: "ნუ შეგეშინდება ნელი სვლის, შეგეშინდეს ერთ ადგილზე გაჩერების.",
        author: "ჩინური ანდაზა",
        category: "მოტივაცია"
    },
    {
        id: 13,
        text: "დისციპლინა ნიშნავს გააკეთო ის, რაც გასაკეთებელია, მაშინაც კი, როცა ამის განწყობა საერთოდ არ გაქვს.",
        author: "უცნობი ავტორი",
        category: "დისციპლინა"
    },
    {
        id: 14,
        text: "რაც უფრო რთულია ბრძოლა, მით უფრო დიდებულია გამარჯვება.",
        author: "თომას პეინი",
        category: "ნებისყოფა"
    },
    {
        id: 15,
        text: "წარმატების საიდუმლო შენს ყოველდღიურ რუტინაში იმალება.",
        author: "ჯონ მაქსველი",
        category: "დისციპლინა"
    },
    {
        id: 16,
        text: "დაიწყე იქიდან, სადაც ხარ. გამოიყენე ის, რაც გაქვს. გააკეთე ის, რაც შეგიძლია.",
        author: "არტურ ეში",
        category: "მოტივაცია"
    },
    {
        id: 17,
        text: "არასოდეს დანებდე იმაზე, რაზეც ყოველდღე ფიქრობ.",
        author: "უინსტონ ჩერჩილი",
        category: "ნებისყოფა"
    },
    {
        id: 18,
        text: "საკუთარ თავზე გამარჯვება ყველაზე დიდი და მნიშვნელოვანი გამარჯვებაა.",
        author: "პლატონი",
        category: "ნებისყოფა"
    },
    {
        id: 19,
        text: "თანმიმდევრულობა არის ის, რაც საშუალო შედეგებს გამორჩეულ მიღწევებად აქცევს.",
        author: "ტონი რობინსი",
        category: "დისციპლინა"
    },
    {
        id: 20,
        text: "დღევანდელი შრომა არის ხვალინდელი თავისუფლების საფასური.",
        author: "უცნობი ავტორი",
        category: "მოტივაცია"
    },
    {
        id: 21,
        text: "შეუპოვრობა არ არის ერთი გრძელი რბოლა; ეს არის ბევრი მოკლე რბოლა, ერთმანეთის მიყოლებით.",
        author: "უოლტერ ელიოტი",
        category: "ნებისყოფა"
    },
    {
        id: 22,
        text: "ფოკუსირდი პროცესზე და არა მხოლოდ შედეგზე — შედეგი თავად მოვა.",
        author: "ბილ უოლში",
        category: "დისციპლინა"
    },
    {
        id: 23,
        text: "ყოველი ახალი დღე არის ახალი შესაძლებლობა, შეცვალო შენი ცხოვრება უკეთესობისკენ.",
        author: "უცნობი ავტორი",
        category: "მოტივაცია"
    },
    {
        id: 24,
        text: "ხასიათი ყალიბდება მაშინ, როცა წინააღმდეგობის მიუხედავად უკან არ იხევ.",
        author: "მარკუს ავრელიუსი",
        category: "ნებისყოფა"
    }
];

// აპლიკაციის მდგომარეობა (State)
const STORAGE_KEY = 'ge_motivation_favorites_v1';
let selectedCategory = 'ყველა';
let currentQuote = QUOTES_DATA[0];
let favorites = [];
let isFavoritesExpanded = true;
let toastTimeout = null;

// DOM ელემენტების რეფერენსები
const quoteContentEl = document.getElementById('quote-content');
const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const quoteCategoryEl = document.getElementById('quote-category');
const quoteCounterEl = document.getElementById('quote-counter');

const newQuoteBtn = document.getElementById('new-quote-btn');
const refreshIcon = document.getElementById('refresh-icon');
const favoriteBtn = document.getElementById('favorite-btn');
const favoriteIcon = document.getElementById('favorite-icon');
const favoriteBtnText = document.getElementById('favorite-btn-text');
const copyBtn = document.getElementById('copy-btn');
const copyBtnText = document.getElementById('copy-btn-text');

const categoryBtns = document.querySelectorAll('.category-btn');
const favoritesCountEl = document.getElementById('favorites-count');
const favoritesListEl = document.getElementById('favorites-list');
const emptyFavoritesEl = document.getElementById('empty-favorites');
const toggleFavoritesBtn = document.getElementById('toggle-favorites-btn');
const toggleFavoritesText = document.getElementById('toggle-favorites-text');
const toggleFavoritesIcon = document.getElementById('toggle-favorites-icon');
const favoritesWrapper = document.getElementById('favorites-wrapper');

const toastEl = document.getElementById('toast');
const toastMessageEl = document.getElementById('toast-message');

/**
 * აპლიკაციის ინიციალიზაცია
 */
function init() {
    loadFavoritesFromStorage();
    // პირველი შემთხვევითი ციტატის შერჩევა ჩატვირთვისას
    const randomIndex = Math.floor(Math.random() * QUOTES_DATA.length);
    currentQuote = QUOTES_DATA[randomIndex];
    renderQuote(currentQuote, false);
    renderFavorites();
    bindEvents();
}

/**
 * LocalStorage-დან ფავორიტების წაკითხვა
 */
function loadFavoritesFromStorage() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                favorites = parsed;
            }
        }
    } catch (error) {
        console.error('ფავორიტების ჩატვირთვის შეცდომა:', error);
        favorites = [];
    }
}

/**
 * LocalStorage-ში ფავორიტების შენახვა
 */
function saveFavoritesToStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
        console.error('ფავორიტების შენახვის შეცდომა:', error);
    }
}

/**
 * გაფილტრული ციტატების მიღება არჩეული კატეგორიის მიხედვით
 */
function getFilteredQuotes() {
    if (selectedCategory === 'ყველა') {
        return QUOTES_DATA;
    }
    return QUOTES_DATA.filter(q => q.category === selectedCategory);
}

/**
 * შემდეგი შემთხვევითი ციტატის გენერაცია (მიმდინარის გამეორების გარეშე)
 */
function getNextRandomQuote() {
    const pool = getFilteredQuotes();
    if (pool.length === 0) return QUOTES_DATA[0];
    if (pool.length === 1) return pool[0];

    const currentText = currentQuote.text || currentQuote.quote;
    const candidates = pool.filter(q => (q.text || q.quote) !== currentText);
    const randomIndex = Math.floor(Math.random() * candidates.length);
    return candidates[randomIndex];
}

/**
 * ახალი ციტატის წამოღება საჯარო API-დან (async/await, fetch)
 * ან ლოკალური კოლექციიდან კატეგორიის მიხედვით
 */
async function fetchNewQuote() {
    // ანიმაციის ეფექტი განახლების ღილაკის ხატულაზე
    if (refreshIcon) {
        refreshIcon.classList.add('rotate-180');
        setTimeout(() => refreshIcon.classList.remove('rotate-180'), 300);
    }

    // თუ არჩეულია კონკრეტული კატეგორია, ვიყენებთ ლოკალურ ციტატებს
    if (selectedCategory !== 'ყველა') {
        const nextQuote = getNextRandomQuote();
        renderQuote(nextQuote, true);
        return;
    }

    // "ყველა" კატეგორიისას მივმართავთ საჯარო API-ს (DummyJSON Quotes)
    try {
        quoteContentEl.classList.remove('opacity-100');
        quoteContentEl.classList.add('opacity-0');

        // მოთხოვნა საჯარო სერვერზე
        const response = await fetch('https://dummyjson.com/quotes/random');

        if (!response.ok) {
            throw new Error(`სერვერმა დააბრუნა სტატუსი: ${response.status}`);
        }

        // response.json() გარდაქმნის JSON ტექსტს JavaScript ობიექტად
        const data = await response.json();

        const apiQuote = {
            id: 'api-' + Date.now(),
            text: data.quote,
            author: data.author,
            category: 'მოტივაცია'
        };

        setTimeout(() => {
            updateQuoteDOM(apiQuote, 1, 1);
            quoteContentEl.classList.remove('opacity-0');
            quoteContentEl.classList.add('opacity-100');
        }, 180);

    } catch (error) {
        console.warn('API-დან მონაცემების მიღება ვერ მოხერხდა, გადავდივართ ლოკალურ ციტატებზე:', error);
        // Fallback: ინტერნეტის გათიშვისას ვიყენებთ ლოკალურ ქართულ ციტატებს
        const nextQuote = getNextRandomQuote();
        renderQuote(nextQuote, true);
    }
}

/**
 * ციტატის ეკრანზე გამოტანა რბილი გადასვლით (Fade Animation)
 */
function renderQuote(quote, animate = true) {
    const pool = getFilteredQuotes();
    const quoteText = quote.text || quote.quote;
    const indexInPool = pool.findIndex(q => (q.text || q.quote) === quoteText);
    const displayIndex = indexInPool !== -1 ? indexInPool + 1 : 1;
    const totalCount = pool.length > 0 ? pool.length : 1;

    if (animate) {
        quoteContentEl.classList.remove('opacity-100');
        quoteContentEl.classList.add('opacity-0');

        setTimeout(() => {
            updateQuoteDOM(quote, displayIndex, totalCount);
            quoteContentEl.classList.remove('opacity-0');
            quoteContentEl.classList.add('opacity-100');
        }, 180);
    } else {
        updateQuoteDOM(quote, displayIndex, totalCount);
    }
}

/**
 * DOM ელემენტების განახლება კონკრეტული ციტატით
 */
function updateQuoteDOM(quote, currentIndex, totalCount) {
    currentQuote = quote;
    const text = quote.text || quote.quote;
    quoteTextEl.textContent = `„${text}“`;
    quoteAuthorEl.textContent = quote.author;
    quoteCategoryEl.textContent = quote.category || 'ზოგადი';
    quoteCounterEl.textContent = `${currentIndex} / ${totalCount}`;
    updateFavoriteButtonState();
}

/**
 * ფავორიტების ღილაკის ვიზუალური სტატუსის განახლება
 */
function updateFavoriteButtonState() {
    const currentText = currentQuote.text || currentQuote.quote;
    const isFav = favorites.some(fav => (fav.text || fav.quote) === currentText);

    if (isFav) {
        favoriteBtn.classList.remove('bg-slate-900/80', 'border-slate-700/70', 'text-slate-200');
        favoriteBtn.classList.add('bg-rose-500/15', 'border-rose-500/40', 'text-rose-300');
        favoriteIcon.setAttribute('fill', 'currentColor');
        favoriteIcon.classList.remove('text-slate-400');
        favoriteIcon.classList.add('text-rose-500');
        favoriteBtnText.textContent = 'ფავორიტებშია';
    } else {
        favoriteBtn.classList.add('bg-slate-900/80', 'border-slate-700/70', 'text-slate-200');
        favoriteBtn.classList.remove('bg-rose-500/15', 'border-rose-500/40', 'text-rose-300');
        favoriteIcon.setAttribute('fill', 'none');
        favoriteIcon.classList.add('text-slate-400');
        favoriteIcon.classList.remove('text-rose-500');
        favoriteBtnText.textContent = 'ფავორიტებში დამატება';
    }
}

/**
 * მიმდინარე ციტატის დამატება / ამოშლა ფავორიტებიდან
 */
function toggleCurrentFavorite() {
    const currentText = currentQuote.text || currentQuote.quote;
    const existingIndex = favorites.findIndex(fav => (fav.text || fav.quote) === currentText);

    if (existingIndex !== -1) {
        favorites.splice(existingIndex, 1);
        showToast('წაიშალა ფავორიტებიდან');
    } else {
        favorites.unshift({ ...currentQuote });
        showToast('დაემატა ფავორიტებში!');
    }

    saveFavoritesToStorage();
    updateFavoriteButtonState();
    renderFavorites();
}

/**
 * ფავორიტის წაშლა ინდექსის მიხედვით
 */
function removeFavoriteByIndex(index) {
    favorites.splice(index, 1);
    saveFavoritesToStorage();
    updateFavoriteButtonState();
    renderFavorites();
    showToast('ციტატა წაიშალა');
}

/**
 * ტექსტის კოპირება ბუფერში (Clipboard)
 */
function copyTextToClipboard(text, feedbackCallback) {
    try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textarea);

        if (successful && feedbackCallback) {
            feedbackCallback();
        }
        showToast('დაკოპირდა!');
    } catch (err) {
        console.error('კოპირების შეცდომა:', err);
        showToast('კოპირება ვერ მოხერხდა');
    }
}

/**
 * DOM მანიპულაციით (createElement, appendChild) ფავორიტების სიის რენდერი
 */
function renderFavorites() {
    favoritesCountEl.textContent = favorites.length;

    if (favorites.length === 0) {
        emptyFavoritesEl.classList.remove('hidden');
        favoritesListEl.classList.add('hidden');
        favoritesListEl.innerHTML = '';
        return;
    }

    emptyFavoritesEl.classList.add('hidden');
    favoritesListEl.classList.remove('hidden');
    favoritesListEl.innerHTML = '';

    favorites.forEach((item, index) => {
        const quoteTextValue = item.text || item.quote;
        const quoteAuthorValue = item.author || 'უცნობი';
        const quoteCategoryValue = item.category || 'ზოგადი';

        // 1. ვქმნით ბარათის მთავარ კონტეინერს <article>
        const card = document.createElement('article');
        card.className = "group bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 rounded-2xl p-5 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4";

        // 2. ტექსტის ბლოკი
        const contentDiv = document.createElement('div');
        contentDiv.className = "space-y-2";

        const metaDiv = document.createElement('div');
        metaDiv.className = "flex items-center gap-2";

        const categoryBadge = document.createElement('span');
        categoryBadge.className = "px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-900/90 text-amber-400 border border-slate-700/70";
        categoryBadge.textContent = quoteCategoryValue;

        const authorSpan = document.createElement('span');
        authorSpan.className = "text-xs text-slate-400 font-medium";
        authorSpan.textContent = `• ${quoteAuthorValue}`;

        metaDiv.appendChild(categoryBadge);
        metaDiv.appendChild(authorSpan);

        const quoteP = document.createElement('p');
        quoteP.className = "text-slate-200 text-sm sm:text-base leading-relaxed";
        quoteP.textContent = `„${quoteTextValue}“`;

        contentDiv.appendChild(metaDiv);
        contentDiv.appendChild(quoteP);

        // 3. მოქმედების ღილაკების ბლოკი (კოპირება და წაშლა)
        const actionsDiv = document.createElement('div');
        actionsDiv.className = "flex items-center gap-2 self-end sm:self-center shrink-0";

        // კოპირების ღილაკი
        const copyBtn = document.createElement('button');
        copyBtn.type = "button";
        copyBtn.className = "fav-copy-btn p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-950 border border-slate-700/60 text-slate-400 hover:text-amber-400 transition-colors cursor-pointer";
        copyBtn.title = "ციტატის კოპირება";
        copyBtn.setAttribute('aria-label', 'კოპირება');
        copyBtn.innerHTML = `<svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>`;
        copyBtn.addEventListener('click', () => {
            copyTextToClipboard(`„${quoteTextValue}“ — ${quoteAuthorValue}`);
        });

        // წაშლის ღილაკი
        const removeBtn = document.createElement('button');
        removeBtn.type = "button";
        removeBtn.className = "fav-remove-btn p-2.5 rounded-xl bg-slate-900/80 hover:bg-rose-500/15 border border-slate-700/60 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer";
        removeBtn.title = "ფავორიტებიდან წაშლა";
        removeBtn.setAttribute('aria-label', 'წაშლა');
        removeBtn.innerHTML = `<svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>`;
        removeBtn.addEventListener('click', () => {
            removeFavoriteByIndex(index);
        });

        actionsDiv.appendChild(copyBtn);
        actionsDiv.appendChild(removeBtn);

        // 4. ბარათში ელემენტების ჩასმა და სიაში დამატება (appendChild)
        card.appendChild(contentDiv);
        card.appendChild(actionsDiv);
        favoritesListEl.appendChild(card);
    });
}

/**
 * Toast შეტყობინების ჩვენება
 */
function showToast(message) {
    toastMessageEl.textContent = message;
    toastEl.classList.remove('opacity-0', 'translate-y-3');
    toastEl.classList.add('opacity-100', 'translate-y-0');

    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }
    toastTimeout = setTimeout(() => {
        toastEl.classList.remove('opacity-100', 'translate-y-0');
        toastEl.classList.add('opacity-0', 'translate-y-3');
    }, 2200);
}

/**
 * მოვლენების (Event Listeners) მიბმა ღილაკებზე
 */
function bindEvents() {
    // 1. ახალი ციტატის ღილაკი (API მოთხოვნა / შემთხვევითი ციტატა)
    newQuoteBtn.addEventListener('click', fetchNewQuote);

    // 2. ფავორიტებში დამატების / წაშლის ღილაკი
    favoriteBtn.addEventListener('click', toggleCurrentFavorite);

    // 3. მიმდინარე ციტატის კოპირების ღილაკი
    copyBtn.addEventListener('click', () => {
        const text = currentQuote.text || currentQuote.quote;
        const formatted = `„${text}“ — ${currentQuote.author}`;
        copyTextToClipboard(formatted, () => {
            copyBtnText.textContent = 'დაკოპირდა!';
            copyBtn.classList.add('border-emerald-500/50', 'text-emerald-300');
            setTimeout(() => {
                copyBtnText.textContent = 'კოპირება';
                copyBtn.classList.remove('border-emerald-500/50', 'text-emerald-300');
            }, 1800);
        });
    });

    // 4. კატეგორიების ფილტრაცია
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            if (category === selectedCategory) return;

            selectedCategory = category;

            // აქტიური ღილაკის სტილის განახლება
            categoryBtns.forEach(b => {
                b.classList.remove('bg-amber-500', 'text-slate-950', 'shadow-md', 'shadow-amber-500/20');
                b.classList.add('bg-slate-800/80', 'text-slate-300', 'border', 'border-slate-700/60');
            });
            btn.classList.remove('bg-slate-800/80', 'text-slate-300', 'border', 'border-slate-700/60');
            btn.classList.add('bg-amber-500', 'text-slate-950', 'shadow-md', 'shadow-amber-500/20');

            // ახალი კატეგორიიდან ციტატის ჩვენება
            const pool = getFilteredQuotes();
            const currentText = currentQuote.text || currentQuote.quote;
            if (!pool.some(q => (q.text || q.quote) === currentText)) {
                const randomQuote = pool[Math.floor(Math.random() * pool.length)];
                renderQuote(randomQuote, true);
            } else {
                renderQuote(currentQuote, false);
            }
        });
    });

    // 5. ფავორიტების სექციის ჩაკეცვა / გაშლა
    toggleFavoritesBtn.addEventListener('click', () => {
        isFavoritesExpanded = !isFavoritesExpanded;
        if (isFavoritesExpanded) {
            favoritesWrapper.classList.remove('hidden');
            toggleFavoritesText.textContent = 'ჩაკეცვა';
            toggleFavoritesIcon.classList.remove('-rotate-90');
        } else {
            favoritesWrapper.classList.add('hidden');
            toggleFavoritesText.textContent = 'გაშლა';
            toggleFavoritesIcon.classList.add('-rotate-90');
        }
    });
}

// აპლიკაციის გაშვება (უსაფრთხო ინიციალიზაცია ნებისმიერ გარემოში)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
