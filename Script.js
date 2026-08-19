const STORAGE_KEY = "namaste-order-desk-menu";
const MENU_VERSION_KEY = "namaste-order-desk-menu-version";
const MENU_VERSION = "2026-08-19-waiter-flow-2";
const HISTORY_KEY = "namaste-order-desk-history";

const starterMenu = [
    { name: "Chicken Tikka Kathi Roll", category: "Kathi Rolls", price: 9.95, tags: ["chicken"] },
    { name: "Veg Kathi Roll", category: "Kathi Rolls", price: 9.5, tags: ["veg"] },
    { name: "Paneer Tikka Kathi Roll", category: "Kathi Rolls", price: 9.95, tags: ["veg"] },
    { name: "Anda Egg Roll", category: "Kathi Rolls", price: 9.5, tags: ["egg"] },
    { name: "Mutton Seekh Kathi Roll", category: "Kathi Rolls", price: 10.95, tags: ["mutton"] },
    { name: "Soya Chaap Roll", category: "Kathi Rolls", price: 9.95, tags: ["veg"] },
    { name: "Malai Tikka Kathi Roll", category: "Kathi Rolls", price: 9.95, tags: ["chicken"] },
    { name: "Hara Bhara Tikka Salad", category: "Salads", price: 11.5, tags: ["veg", "new"] },
    { name: "Paneer Tikka Salad", category: "Salads", price: 11.5, tags: ["veg"] },
    { name: "Cholay Bhature", category: "Amritsari Specials", price: 14.95, tags: ["veg"] },
    { name: "Aloo Puri", category: "Amritsari Specials", price: 14.95, tags: ["veg"] },
    { name: "Veg Spring Roll", category: "Indo Chinese", price: 7.95, tags: ["veg"] },
    { name: "Chicken Lollypop", category: "Indo Chinese", price: 9.95, tags: ["chicken"] },
    { name: "Chicken 65", category: "Indo Chinese", price: 12.5, tags: ["chicken", "spicy"] },
    { name: "Gobi Manchurian", category: "Indo Chinese", price: 15.5, tags: ["veg"] },
    { name: "Veg Manchurian", category: "Indo Chinese", price: 15.5, tags: ["veg"] },
    { name: "Chilli Paneer", category: "Indo Chinese", price: 16.5, tags: ["veg", "spicy"] },
    { name: "Chilli Pepper Chicken", category: "Indo Chinese", price: 16.5, tags: ["chicken", "spicy", "new"] },
    { name: "Chilli Chicken", category: "Indo Chinese", price: 16.5, tags: ["chicken", "spicy"] },
    { name: "Chicken Manchurian", category: "Indo Chinese", price: 16.5, tags: ["chicken"] },
    { name: "Schezwan Chicken Spicy", category: "Indo Chinese", price: 17.5, tags: ["chicken", "spicy"] },
    { name: "Veg Chowmein", category: "Rice, Noodles & Combos", price: 14.5, tags: ["veg"] },
    { name: "Chicken Chowmein", category: "Rice, Noodles & Combos", price: 15.5, tags: ["chicken"] },
    { name: "Schezwan Chicken Chowmein", category: "Rice, Noodles & Combos", price: 15.5, tags: ["chicken", "spicy"] },
    { name: "Veg Fried Rice", category: "Rice, Noodles & Combos", price: 12.5, tags: ["veg"] },
    { name: "Schezwan Chicken Fried Rice", category: "Rice, Noodles & Combos", price: 14.5, tags: ["chicken", "spicy"] },
    { name: "Chicken Fried Rice", category: "Rice, Noodles & Combos", price: 14.5, tags: ["chicken"] },
    { name: "Non Veg Combo", category: "Rice, Noodles & Combos", price: 18.5, tags: ["chicken"] },
    { name: "Veg Combo", category: "Rice, Noodles & Combos", price: 16.5, tags: ["veg"] },
    { name: "Street Style Chicken", category: "Street Style Curry", price: 16.5, tags: ["chicken"] },
    { name: "Street Style Railway Mutton", category: "Street Style Curry", price: 17.5, tags: ["mutton"] },
    { name: "Street Style Mattar Paneer", category: "Street Style Curry", price: 16.5, tags: ["veg"] },
    { name: "Street Style Dal Fry", category: "Street Style Curry", price: 15.5, tags: ["veg"] },
    { name: "Street Style Rajma Chawal", category: "Street Style Curry", price: 15.5, tags: ["veg"] },
    { name: "Street Style Butter Chicken", category: "Street Style Curry", price: 16.5, tags: ["chicken"] },
    { name: "Street Style Chole Chawal", category: "Street Style Curry", price: 15.5, tags: ["veg", "new"] },
    { name: "Street Style Veg Bowl", category: "Bowls", price: 14.95, tags: ["veg"] },
    { name: "Street Style Non-Veg Bowl", category: "Bowls", price: 15.5, tags: ["chicken"] },
    { name: "Chicken Tikka Loaded Fries", category: "Grilled Sandwich", price: 12.5, tags: ["chicken", "new"] },
    { name: "Gol Gappe Pani Puri 5pcs", category: "Chaat", price: 6.5, tags: ["veg"] },
    { name: "Chatpati Chaat Papdi", category: "Chaat", price: 9.95, tags: ["veg"] },
    { name: "Sev Puri", category: "Chaat", price: 8.5, tags: ["veg"] },
    { name: "Aloo Chaat", category: "Chaat", price: 8.5, tags: ["veg"] },
    { name: "Dahi Bhallay", category: "Chaat", price: 8.5, tags: ["veg"] },
    { name: "Railway Bhel Puri", category: "Chaat", price: 7.5, tags: ["veg"] },
    { name: "Karara Palak Chaat", category: "Chaat", price: 9.95, tags: ["veg"] },
    { name: "Samosa Chole Chaat", category: "Chaat", price: 10.95, tags: ["veg"] },
    { name: "Aloo Tikki Chole Chaat", category: "Chaat", price: 10.95, tags: ["veg"] },
    { name: "Dahi Puri", category: "Chaat", price: 9.95, tags: ["veg"] },
    { name: "Mirchi Chaat", category: "Chaat", price: 8.95, tags: ["veg", "spicy"] },
    { name: "Mix Chaat Platter", category: "Chaat", price: 16.95, tags: ["veg"] },
    { name: "Mathura Kachori Chaat", category: "Chaat", price: 10.95, tags: ["veg", "new"] },
    { name: "Samosa Plate", category: "Small Plates", price: 5.5, tags: ["veg"] },
    { name: "Bun Tikki Plate Fries", category: "Small Plates", price: 7.5, tags: ["veg"] },
    { name: "Bun Samosa", category: "Small Plates", price: 7.5, tags: ["veg"] },
    { name: "Vada Pav", category: "Small Plates", price: 7.5, tags: ["veg"] },
    { name: "Pav Bhaji", category: "Small Plates", price: 11.5, tags: ["veg"] },
    { name: "Keema Pav", category: "Small Plates", price: 12.95, tags: ["mutton"] },
    { name: "Mutton Pav", category: "Small Plates", price: 12.95, tags: ["mutton"] },
    { name: "Highway Bhurji Pav", category: "Small Plates", price: 9.95, tags: ["egg"] },
    { name: "Chicken Tikka Bun", category: "Small Plates", price: 9.95, tags: ["chicken", "new"] },
    { name: "Chicken Dum Biriyani With Bone", category: "Biryani", price: 19.5, tags: ["chicken"] },
    { name: "Lamb Biryani", category: "Biryani", price: 22.5, tags: ["mutton"] },
    { name: "Vegetable Biryani", category: "Biryani", price: 17.5, tags: ["veg"] },
    { name: "Masala Chai", category: "Hot Drinks", price: 3.5, tags: ["drink"] },
    { name: "Karak Chai", category: "Hot Drinks", price: 3.5, tags: ["drink"] },
    { name: "Elaichi Chai", category: "Hot Drinks", price: 3.5, tags: ["drink"] },
    { name: "Pista Kesar Lassi", category: "Cold Drinks", price: 6.5, tags: ["drink"] },
    { name: "Mango Lassi", category: "Cold Drinks", price: 5.95, tags: ["drink"] },
    { name: "Sweet Lassi", category: "Cold Drinks", price: 5.95, tags: ["drink"] },
    { name: "Salted Lassi", category: "Cold Drinks", price: 5.95, tags: ["drink"] },
    { name: "Rose Lassi", category: "Cold Drinks", price: 5.95, tags: ["drink"] },
    { name: "Nimbu Masala", category: "Street Drinks", price: 4.5, tags: ["drink"] },
    { name: "Masala Coke", category: "Street Drinks", price: 4.5, tags: ["drink"] },
    { name: "Jaljeera", category: "Street Drinks", price: 4.5, tags: ["drink"] },
    { name: "Limca", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Thumbs Up", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Coke", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Coke Zero", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Fanta", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Goli Soda", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Frooti", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Frooti 300 ml", category: "Street Drinks", price: 3.5, tags: ["drink"] },
    { name: "Water", category: "Street Drinks", price: 2, tags: ["drink"] },
    { name: "Extra Cholay", category: "Extras", price: 4.95, tags: ["extra"] },
    { name: "Extra Bhature", category: "Extras", price: 4.5, tags: ["extra"] },
    { name: "Extra Pao", category: "Extras", price: 2.5, tags: ["extra"] },
    { name: "Fries", category: "Extras", price: 5.5, tags: ["extra"] },
    { name: "Masala Fries", category: "Extras", price: 5.95, tags: ["extra", "spicy"] },
    { name: "Masala Corn", category: "Extras", price: 4.95, tags: ["extra"] },
    { name: "Extra Sauces", category: "Extras", price: 0.75, tags: ["extra"] },
    { name: "Extra Rabri Portion", category: "Extras", price: 3.95, tags: ["extra"] },
    { name: "Jalebi Plate", category: "Sweets", price: 6.5, tags: ["sweet"] },
    { name: "Jalebi Rabri", category: "Sweets", price: 7.5, tags: ["sweet"] },
    { name: "Gulab Jamun", category: "Sweets", price: 5.5, tags: ["sweet"] },
    { name: "Kulfi", category: "Sweets", price: 4.95, tags: ["sweet"] },
    { name: "Kulfi Falooda", category: "Sweets", price: 7.95, tags: ["sweet"] }
];

const state = {
    menu: loadMenu(),
    order: [],
    orderHistory: loadOrderHistory(),
    selectedItem: null,
    activeCategory: "",
    highlightedSuggestion: -1
};

const searchInput = document.querySelector("#itemSearch");
const suggestionsList = document.querySelector("#suggestionsList");
const clearSearchButton = document.querySelector("#clearSearch");
const selectedItemPanel = document.querySelector("#selectedItem");
const selectedName = document.querySelector("#selectedName");
const selectedCategory = document.querySelector("#selectedCategory");
const selectedTags = document.querySelector("#selectedTags");
const selectedPrice = document.querySelector("#selectedPrice");
const quantityInput = document.querySelector("#quantityInput");
const quantityButtons = document.querySelectorAll("[data-add-quantity]");
const spiceLevelField = document.querySelector("#spiceLevelField");
const spiceLevelInput = document.querySelector("#spiceLevel");
const spiceButtons = document.querySelectorAll("[data-spice]");
const notesInput = document.querySelector("#itemNotes");
const addItemButton = document.querySelector("#addItem");
const menuGrid = document.querySelector("#menuGrid");
const quickFilters = document.querySelector(".quick-filters");
const orderLines = document.querySelector("#orderLines");
const emptyOrder = document.querySelector("#emptyOrder");
const subtotalElement = document.querySelector("#subtotal");
const grandTotalElement = document.querySelector("#grandTotal");
const tableNumber = document.querySelector("#tableNumber");
const tableField = tableNumber.closest("label");
const customerNameField = document.querySelector("#customerNameField");
const customerNameInput = document.querySelector("#customerName");
const serverName = document.querySelector("#serverName");
const orderType = document.querySelector("#orderType");
const ticketSubjectLabel = document.querySelector("#ticketSubjectLabel");
const ticketTable = document.querySelector("#ticketTable");
const ticketServer = document.querySelector("#ticketServer");
const ticketMode = document.querySelector("#ticketMode");
const ticketTime = document.querySelector("#ticketTime");
const menuForm = document.querySelector("#menuForm");
const saveOrderButton = document.querySelector("#saveOrder");
const clearHistoryButton = document.querySelector("#clearHistory");
const historyList = document.querySelector("#historyList");
const emptyHistory = document.querySelector("#emptyHistory");
const mobileOrderCount = document.querySelector("#mobileOrderCount");
const mobileOrderTotal = document.querySelector("#mobileOrderTotal");
const viewOrderButton = document.querySelector("#viewOrder");

function loadMenu() {
    try {
        if (localStorage.getItem(MENU_VERSION_KEY) !== MENU_VERSION) {
            localStorage.setItem(MENU_VERSION_KEY, MENU_VERSION);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(starterMenu));
            return starterMenu;
        }

        const savedMenu = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(savedMenu) && savedMenu.length ? savedMenu : starterMenu;
    } catch {
        return starterMenu;
    }
}

function saveMenu() {
    localStorage.setItem(MENU_VERSION_KEY, MENU_VERSION);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.menu));
}

function loadOrderHistory() {
    try {
        const savedHistory = JSON.parse(localStorage.getItem(HISTORY_KEY));
        return Array.isArray(savedHistory) ? savedHistory : [];
    } catch {
        return [];
    }
}

function saveOrderHistory() {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(state.orderHistory));
}

function formatMoney(value) {
    return new Intl.NumberFormat("nl-NL", {
        style: "currency",
        currency: "EUR"
    }).format(value);
}

function normalize(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    })[character]);
}

function tagClass(value) {
    return normalize(value).replace(/\s+/g, "-") || "custom";
}

function isDrink(item) {
    const tags = Array.isArray(item.tags) ? item.tags : [];
    return tags.includes("drink") || normalize(item.category).includes("drink");
}

function lineDescription(line) {
    return [
        line.item.category,
        line.spiceLevel ? `${line.spiceLevel} spice` : "",
        line.note
    ].filter(Boolean).join(" - ");
}

function getCategories() {
    return Array.from(new Set(state.menu.map((item) => item.category))).sort();
}

function getVisibleMenu() {
    if (!state.activeCategory) {
        return [];
    }
    return state.menu.filter((item) => item.category === state.activeCategory);
}

function getOrderSubtotal() {
    return state.order.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
}

function needsCustomerName() {
    return orderType.value === "Takeaway" || orderType.value === "Delivery";
}

function getOrderSubjectLabel() {
    return needsCustomerName() ? "Customer" : "Table";
}

function getOrderSubject() {
    if (needsCustomerName()) {
        return customerNameInput.value.trim() || "Name needed";
    }

    return tableNumber.value.trim() || "-";
}

function setSelectedQuantity(value) {
    quantityInput.value = String(Math.min(99, Math.max(1, Number(value) || 1)));
}

function setSpiceLevel(value) {
    spiceLevelInput.value = value;
    spiceButtons.forEach((button) => {
        button.classList.toggle("is-active", button.dataset.spice === value);
    });
}

function getMatches(query) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    const words = normalizedQuery.split(" ");
    return state.menu
        .map((item) => {
            const name = normalize(item.name);
            const category = normalize(item.category);
            const startsWithScore = name.startsWith(normalizedQuery) ? 0 : 10;
            const wordScore = name.split(" ").some((word) => word.startsWith(normalizedQuery)) ? 1 : 10;
            const containsScore = name.includes(normalizedQuery) || category.includes(normalizedQuery) ? 2 : 10;
            const initials = item.name.split(/\s+/).map((word) => word[0]).join("").toLowerCase();
            const initialsScore = initials.startsWith(words.join("")) ? 1 : 10;
            const score = Math.min(startsWithScore, wordScore, containsScore, initialsScore);
            return { item, score };
        })
        .filter((result) => result.score < 10)
        .sort((a, b) => a.score - b.score || a.item.name.localeCompare(b.item.name))
        .slice(0, 9)
        .map((result) => result.item);
}

function tagsHtml(tags = []) {
    return tags.map((tag) => `<span class="tag ${tagClass(tag)}">${escapeHtml(tag)}</span>`).join("");
}

function renderFilters() {
    const categories = getCategories();
    quickFilters.innerHTML = categories.map((category, index) => `
        <button class="filter-chip ${category === state.activeCategory ? "is-active" : ""}" type="button" data-category-index="${index}">
            ${escapeHtml(category)}
        </button>
    `).join("");
}

function renderMenu() {
    const visibleMenu = getVisibleMenu();

    if (!state.activeCategory) {
        menuGrid.innerHTML = `<div class="empty-order">Select a category name above to show its items. Click the same category again to hide the list.</div>`;
        return;
    }

    menuGrid.innerHTML = visibleMenu.map((item) => {
        const originalIndex = state.menu.indexOf(item);
        return `
            <article class="menu-card" data-card-pick="${originalIndex}">
                <div class="menu-card-top">
                    <div>
                        <h3>${escapeHtml(item.name)}</h3>
                        <small>${escapeHtml(item.category)}</small>
                    </div>
                    <strong>${formatMoney(item.price)}</strong>
                </div>
                <div>${tagsHtml(item.tags)}</div>
                <div class="menu-card-actions">
                    <button class="secondary-button" type="button" data-pick-item="${originalIndex}">Choose</button>
                    <button class="secondary-button delete-menu-item" type="button" data-delete-item="${originalIndex}" aria-label="Delete ${escapeHtml(item.name)}">x</button>
                </div>
            </article>
        `;
    }).join("");

    if (!visibleMenu.length) {
        menuGrid.innerHTML = `<div class="empty-order">No items in ${escapeHtml(state.activeCategory)} yet.</div>`;
    }
}

function renderSuggestions() {
    const matches = getMatches(searchInput.value);
    state.highlightedSuggestion = matches.length ? Math.max(state.highlightedSuggestion, 0) : -1;

    if (!matches.length) {
        suggestionsList.classList.remove("is-open");
        suggestionsList.innerHTML = "";
        return;
    }

    suggestionsList.innerHTML = matches.map((item, index) => `
        <button class="suggestion-button ${index === state.highlightedSuggestion ? "is-active" : ""}" type="button" role="option" data-suggestion="${state.menu.indexOf(item)}" aria-selected="${index === state.highlightedSuggestion}">
            <span>
                <strong>${escapeHtml(item.name)}</strong>
                <small>${escapeHtml(item.category)} - ${escapeHtml(item.tags.join(", ") || "menu item")}</small>
            </span>
            <strong>${formatMoney(item.price)}</strong>
        </button>
    `).join("");
    suggestionsList.classList.add("is-open");
}

function selectItem(item) {
    state.selectedItem = item;
    selectedName.textContent = item.name;
    selectedCategory.textContent = item.category;
    selectedTags.innerHTML = tagsHtml(item.tags);
    selectedPrice.textContent = formatMoney(item.price);
    selectedItemPanel.hidden = false;
    addItemButton.disabled = false;
    spiceLevelField.hidden = isDrink(item);
    if (isDrink(item)) {
        setSpiceLevel("Medium");
    }
    searchInput.value = item.name;
    suggestionsList.classList.remove("is-open");
    selectedItemPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function addSelectedItem() {
    if (!state.selectedItem) return;
    const quantity = Math.max(1, Number(quantityInput.value) || 1);
    const note = notesInput.value.trim();
    const spiceLevel = isDrink(state.selectedItem) ? "" : spiceLevelInput.value;
    const existingLine = state.order.find((line) => (
        line.item.name === state.selectedItem.name &&
        line.note === note &&
        line.spiceLevel === spiceLevel
    ));

    if (existingLine) {
        existingLine.quantity += quantity;
    } else {
        state.order.push({
            item: state.selectedItem,
            quantity,
            spiceLevel,
            note
        });
    }

    setSelectedQuantity(1);
    setSpiceLevel("Medium");
    notesInput.value = "";
    searchInput.value = "";
    state.selectedItem = null;
    selectedItemPanel.hidden = true;
    spiceLevelField.hidden = true;
    addItemButton.disabled = true;
    renderOrder();
}

function renderOrder() {
    emptyOrder.hidden = state.order.length > 0;
    orderLines.innerHTML = state.order.map((line, index) => `
        <article class="order-line">
            <div class="line-top">
                <div class="line-title">
                    <strong>${escapeHtml(line.item.name)}</strong>
                    <small>${escapeHtml(lineDescription(line))}</small>
                </div>
                <strong>${formatMoney(line.item.price * line.quantity)}</strong>
            </div>
            <div class="line-actions">
                <div class="qty-controls" aria-label="Quantity for ${escapeHtml(line.item.name)}">
                    <button type="button" data-qty-down="${index}" aria-label="Decrease quantity">-</button>
                    <span>${line.quantity}</span>
                    <button type="button" data-qty-up="${index}" aria-label="Increase quantity">+</button>
                </div>
                <button class="remove-line" type="button" data-remove-line="${index}">Remove</button>
            </div>
        </article>
    `).join("");

    const subtotal = getOrderSubtotal();
    const itemCount = state.order.reduce((sum, line) => sum + line.quantity, 0);
    subtotalElement.textContent = formatMoney(subtotal);
    grandTotalElement.textContent = formatMoney(subtotal);
    saveOrderButton.disabled = state.order.length === 0;
    mobileOrderCount.textContent = `${itemCount} item${itemCount === 1 ? "" : "s"}`;
    mobileOrderTotal.textContent = formatMoney(subtotal);
}

function renderTableOptions() {
    const tables = [
        ...Array.from({ length: 16 }, (_, index) => `Inside ${index + 1}`),
        ...Array.from({ length: 4 }, (_, index) => `Bar ${index + 1}`),
        ...Array.from({ length: 4 }, (_, index) => `Terrace ${index + 1}`)
    ];

    tableNumber.innerHTML = tables.map((table) => `
        <option value="${table}" ${table === "Inside 12" ? "selected" : ""}>${table}</option>
    `).join("");
}

function syncTicketMeta() {
    const customerOrder = needsCustomerName();
    tableField.hidden = customerOrder;
    customerNameField.hidden = !customerOrder;
    ticketSubjectLabel.textContent = getOrderSubjectLabel();
    ticketTable.textContent = getOrderSubject();
    ticketServer.textContent = serverName.value.trim() || "-";
    ticketMode.textContent = orderType.value;
    ticketTime.textContent = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit"
    }).format(new Date());
}

function renderHistory() {
    emptyHistory.hidden = state.orderHistory.length > 0;
    clearHistoryButton.disabled = state.orderHistory.length === 0;

    historyList.innerHTML = state.orderHistory.slice(0, 12).map((order) => `
        <article class="history-order">
            <header>
                <strong>${escapeHtml(order.subject || order.table)}</strong>
                <strong>${formatMoney(order.total)}</strong>
            </header>
            <small>${escapeHtml(order.subjectLabel || "Table")}: ${escapeHtml(order.subject || order.table)} - ${escapeHtml(order.mode)} - ${escapeHtml(order.server)} - ${escapeHtml(order.createdAt)}</small>
            <ul>
                ${order.items.map((item) => `
                    <li>${item.quantity} x ${escapeHtml(item.name)}${item.details ? ` (${escapeHtml(item.details)})` : ""}</li>
                `).join("")}
            </ul>
            <footer>
                <small>${order.items.length} item${order.items.length === 1 ? "" : "s"}</small>
                <small>${escapeHtml(order.id)}</small>
            </footer>
        </article>
    `).join("");
}

function completeOrder() {
    if (!state.order.length) return;

    const now = new Date();
    const order = {
        id: `#${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(state.orderHistory.length + 1).padStart(3, "0")}`,
        createdAt: new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        }).format(now),
        table: tableNumber.value || "-",
        subjectLabel: getOrderSubjectLabel(),
        subject: getOrderSubject(),
        server: serverName.value.trim() || "-",
        mode: orderType.value,
        total: getOrderSubtotal(),
        items: state.order.map((line) => ({
            name: line.item.name,
            quantity: line.quantity,
            details: lineDescription(line),
            lineTotal: line.item.price * line.quantity
        }))
    };

    state.orderHistory.unshift(order);
    state.orderHistory = state.orderHistory.slice(0, 50);
    saveOrderHistory();
    state.order = [];
    renderOrder();
    renderHistory();
}

function copyOrder() {
    const lines = state.order.map((line) => {
        const details = lineDescription(line);
        return `${line.quantity} x ${line.item.name}${details ? ` (${details})` : ""} - ${formatMoney(line.item.price * line.quantity)}`;
    });
    const subtotal = getOrderSubtotal();
    const text = [
        `Order: ${orderType.value}`,
        `${getOrderSubjectLabel()}: ${getOrderSubject()}`,
        `Server: ${serverName.value || "-"}`,
        "",
        ...lines,
        "",
        `Subtotal: ${formatMoney(subtotal)}`,
        `Total: ${formatMoney(subtotal)}`
    ].join("\n");

    navigator.clipboard?.writeText(text);
}

searchInput.addEventListener("input", () => {
    state.highlightedSuggestion = -1;
    renderSuggestions();
});

searchInput.addEventListener("keydown", (event) => {
    const suggestions = Array.from(suggestionsList.querySelectorAll("[data-suggestion]"));
    if (!suggestions.length) return;

    if (event.key === "ArrowDown") {
        event.preventDefault();
        state.highlightedSuggestion = (state.highlightedSuggestion + 1) % suggestions.length;
        renderSuggestions();
    }

    if (event.key === "ArrowUp") {
        event.preventDefault();
        state.highlightedSuggestion = (state.highlightedSuggestion - 1 + suggestions.length) % suggestions.length;
        renderSuggestions();
    }

    if (event.key === "Enter") {
        event.preventDefault();
        const button = suggestions[state.highlightedSuggestion] || suggestions[0];
        selectItem(state.menu[Number(button.dataset.suggestion)]);
    }
});

suggestionsList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-suggestion]");
    if (!button) return;
    selectItem(state.menu[Number(button.dataset.suggestion)]);
});

quickFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category-index]");
    if (!button) return;
    const category = getCategories()[Number(button.dataset.categoryIndex)] || "";
    state.activeCategory = state.activeCategory === category ? "" : category;
    renderFilters();
    renderMenu();
});

menuGrid.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-item]");
    if (deleteButton) {
        state.menu.splice(Number(deleteButton.dataset.deleteItem), 1);
        if (!getCategories().includes(state.activeCategory)) {
            state.activeCategory = "";
        }
        saveMenu();
        renderFilters();
        renderMenu();
        renderSuggestions();
        return;
    }

    const pickButton = event.target.closest("[data-pick-item], [data-card-pick]");
    if (pickButton) {
        selectItem(state.menu[Number(pickButton.dataset.pickItem || pickButton.dataset.cardPick)]);
    }
});

orderLines.addEventListener("click", (event) => {
    const down = event.target.closest("[data-qty-down]");
    const up = event.target.closest("[data-qty-up]");
    const remove = event.target.closest("[data-remove-line]");

    if (down) {
        const line = state.order[Number(down.dataset.qtyDown)];
        line.quantity -= 1;
        if (line.quantity <= 0) {
            state.order.splice(Number(down.dataset.qtyDown), 1);
        }
    }

    if (up) {
        state.order[Number(up.dataset.qtyUp)].quantity += 1;
    }

    if (remove) {
        state.order.splice(Number(remove.dataset.removeLine), 1);
    }

    renderOrder();
});

menuForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#newItemName").value.trim();
    const category = document.querySelector("#newItemCategory").value.trim() || "Other";
    const price = Number(document.querySelector("#newItemPrice").value);
    const tags = document.querySelector("#newItemTags").value
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean);

    if (!name || Number.isNaN(price)) return;

    state.menu.push({ name, category, price, tags });
    state.activeCategory = category;
    saveMenu();
    menuForm.reset();
    renderFilters();
    renderMenu();
});

clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    suggestionsList.classList.remove("is-open");
    state.selectedItem = null;
    selectedItemPanel.hidden = true;
    spiceLevelField.hidden = true;
    setSpiceLevel("Medium");
    addItemButton.disabled = true;
    searchInput.focus();
});

addItemButton.addEventListener("click", addSelectedItem);
quantityButtons.forEach((button) => {
    button.addEventListener("click", () => {
        setSelectedQuantity(button.dataset.addQuantity);
        addSelectedItem();
    });
});
spiceButtons.forEach((button) => {
    button.addEventListener("click", () => setSpiceLevel(button.dataset.spice));
});
viewOrderButton.addEventListener("click", () => {
    document.querySelector("#currentTicket").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#clearOrder").addEventListener("click", () => {
    state.order = [];
    renderOrder();
});

document.querySelector("#copyOrder").addEventListener("click", copyOrder);
document.querySelector("#printOrder").addEventListener("click", () => window.print());
document.querySelector("#resetMenu").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state.menu = starterMenu.slice();
    state.activeCategory = "";
    renderFilters();
    renderMenu();
    renderSuggestions();
});

[tableNumber, customerNameInput, serverName, orderType].forEach((input) => input.addEventListener("input", syncTicketMeta));
[tableNumber, orderType].forEach((input) => input.addEventListener("change", syncTicketMeta));
saveOrderButton.addEventListener("click", completeOrder);
clearHistoryButton.addEventListener("click", () => {
    state.orderHistory = [];
    saveOrderHistory();
    renderHistory();
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-area")) {
        suggestionsList.classList.remove("is-open");
    }
});

renderTableOptions();
renderFilters();
renderMenu();
renderOrder();
renderHistory();
syncTicketMeta();
setInterval(syncTicketMeta, 30000);
