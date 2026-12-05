const SUPABASE_URL = "https://bnpisqvplihdrnqogmbf.supabase.co";
const SUPABASE_KEY = "sb_publishable_PifCzBKtlJpqQXwy73LhKQ_JyAyqj1S";
const supabaseClient = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;
console.log("Supabase connected:", !!supabaseClient);

let cars = [];
let currentBrand = "";
let isBrandTransitioning = false;
const BRAND_LOADER_DURATION_MS = 2000;
const BRAND_LOADER_FADE_MS = 300;

async function loadCars() {
    if (!supabaseClient) {
        console.error("Supabase client is not initialized.");
        displayCars([]);
        return;
    }

    const { data, error } = await supabaseClient
        .from("cars")
        .select("*")
        .eq("is_published", true)
        .order("id", { ascending: true });

    if (error) {
        console.error("Error fetching cars:", error);
        displayCars([]);
        return;
    }

    cars = data || [];
    displayCars(cars);
}

const fetchCars = loadCars;

function displayCars(list) {
    const container = document.getElementById("car-list");
    if (!container) return;

    if (!list || list.length === 0) {
        container.innerHTML = "<p>მანქანა ვერ მოიძებნა.</p>";
        return;
    }

    container.innerHTML = list.map(car => {
        const brand = car.brand ?? "";
        const model = car.model ?? "";
        const year = car.year ?? "";
        const price = Number(car.price ?? 0).toLocaleString();
        const imageSrc = car.image_url || car.image || "";

        return `
            <div class="car-card">
                <img src="${imageSrc}" alt="${brand} ${model}">
                <div class="car-info">
                    <h3>${brand} ${model}</h3>
                    <p>გამოშვების წელი: ${year}</p>
                    <div class="price">
                        $${price}
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function applyFilters() {
    const brand = document.getElementById("brandFilter").value;
    const maxPriceValue = document.getElementById("maxPrice").value.trim();
    const maxPrice = maxPriceValue === "" ? null : Number(maxPriceValue);
    const query = document.getElementById("search").value.trim().toLowerCase();

    const filtered = cars.filter(car => {
        const carBrand = car.brand ?? "";
        const carModel = car.model ?? "";
        const carPrice = Number(car.price);

        const matchesBrand = !brand || carBrand === brand;
        const matchesPrice = maxPrice === null || Number.isNaN(maxPrice) || carPrice <= maxPrice;
        const matchesSearch = (carBrand + " " + carModel)
            .toLowerCase().includes(query);

        return matchesBrand && matchesPrice && matchesSearch;
    });

    currentBrand = brand;
    displayCars(filtered);
}

function runBrandTransition(onReady) {
    const loader = document.getElementById("brand-loader");
    const progressBar = document.getElementById("loader-progress-bar");
    const brandSelect = document.getElementById("brandFilter");

    if (!loader || !progressBar) {
        onReady();
        return;
    }

    isBrandTransitioning = true;
    if (brandSelect) {
        brandSelect.disabled = true;
        brandSelect.blur();
    }

    progressBar.classList.remove("is-animating");
    void progressBar.offsetWidth;
    progressBar.classList.add("is-animating");

    loader.setAttribute("aria-hidden", "false");
    loader.classList.add("is-active");

    setTimeout(() => {
        onReady();
        loader.classList.remove("is-active");
        loader.setAttribute("aria-hidden", "true");

        setTimeout(() => {
            progressBar.classList.remove("is-animating");
            if (brandSelect) {
                brandSelect.disabled = false;
            }
            isBrandTransitioning = false;
        }, BRAND_LOADER_FADE_MS);
    }, BRAND_LOADER_DURATION_MS);
}

function filterCars() {
    if (isBrandTransitioning) return;

    const nextBrand = document.getElementById("brandFilter").value;
    const shouldShowLoader = nextBrand !== "" && nextBrand !== currentBrand;

    if (shouldShowLoader) {
        runBrandTransition(applyFilters);
        return;
    }

    applyFilters();
}

function searchCars() {
    if (isBrandTransitioning) return;
    filterCars();
}

document.addEventListener("keydown", event => {
    if (isBrandTransitioning) {
        event.preventDefault();
    }
});

loadCars();