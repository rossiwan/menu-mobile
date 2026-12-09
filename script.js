// =========================================================================
// [การตั้งค่าสีของ Tailwind CSS]
// =========================================================================
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    brand: {
                        orange: '#d9532f',
                        orangeDark: '#b83f1e',
                        gold: '#f59e0b',
                        cream: '#faf7f2',
                        dark: '#292524',
                        muted: '#78716c'
                    }
                }
            }
        }
    };
}

// =========================================================================
// คำแปล UI (TH / EN / CN) และตัวเลือกความเผ็ด / ท็อปปิ้ง
// =========================================================================
const uiTranslations = {
    th: {
        shopName: "ครัวครัวบ้านแม่ตามสั่ง",
        headerCallStaff: "เรียกพนักงาน",
        helperBanner: "",
        heroBadge: "🔥 ผัดสดใหม่ จานต่อจาน • ราดข้าว & กับข้าว",
        heroTitle: "เลือกเมนูที่ชอบ แล้วยื่นหน้าจอให้พนักงานได้เลย",
        heroSubtitle: "กดที่เมนูเพื่อเลือกราดข้าวหรือกับข้าว เนื้อสัตว์ ระดับความเผ็ด และสร้างการ์ดภาษาไทยตัวใหญ่สำหรับยื่นให้พนักงานจดออเดอร์",
        searchPlaceholder: "ค้นหาเมนูอาหาร... (เช่น กะเพรา, พะแนง, ข้าวผัด, ต้มยำ)",
        itemsCount: "รายการ",
        emptyTitle: "ไม่พบเมนูที่ค้นหา",
        emptySub: "ลองค้นหาด้วยคำอื่น หรือเลือกดูจากหมวดหมู่ทั้งหมด",
        viewMenuBtn: "เลือกดู / ยื่นให้พนักงาน",
        selectItem: "เลือกเมนู",
        addToCart: "เพิ่มลงตะกร้า",
        cartButton: "ตะกร้า",
        cartTitle: "ตะกร้าของฉัน",
        cartSubtitle: "ตรวจสอบรายการก่อนยื่นให้พนักงาน",
        cartEmpty: "ยังไม่มีรายการในตะกร้า",
        cartTotal: "รวมทั้งหมด",
        showCartToStaff: "แสดงรายการให้พนักงาน",
        removeFromCart: "ลบ",
        labelMode: "เลือกรูปแบบ (ราดข้าว / กับข้าว)",
        labelVariant: "เลือกเนื้อสัตว์ / รายการ",
        labelPreparation: "เลือกวิธีผัด",
        labelTomYumStyle: "เลือกรูปแบบน้ำต้มยำ",
        labelSukiStyle: "เลือกรูปแบบสุกี้",
        labelVegetable: "เลือกผัก",
        badgeRequired: "ราคาตามเมนู",
        labelSpice: "ระดับความเผ็ด",
        labelAddon: "เพิ่มท็อปปิ้งพิเศษ",
        labelNote: "หมายเหตุเพิ่มเติมถึงครัว",
        notePlaceholder: "เช่น ไม่ใส่ผัก, ไม่ใส่ผงชูรส, ขอช้อนส้อม...",
        staffCardBadge: "การ์ดยื่นให้พนักงานดู (Show to Staff)",
        fullscreenBtn: "ขยายเต็มจอให้พนักงานอ่าน",
        estPriceLabel: "ราคาประเมินโดยประมาณ",
        modalCallStaffBtn: "เรียกพนักงาน",
        modalCloseBtn: "ปิด",
        fsCallStaffBtn: "เรียกพนักงานมารับออเดอร์",
        fsCloseBtn: "ย่อกลับ",
        callStaffTitle: "กำลังเรียกพนักงาน...",
        callStaffSub: "กรุณารอสักครู่ หรือยกหน้าจอนี้ให้พนักงานดู",
        closeCallStaffBtn: "ปิดหน้าต่าง"
    },
    en: {
        shopName: "Kruebaanmae Made-to-Order",
        headerCallStaff: "Call Staff",
        helperBanner: "Thai dish names are always shown below each title in terracotta orange so you can easily show them to our staff.",
        heroBadge: "🔥 Freshly Wok-Fried • On Rice & Side Dishes",
        heroTitle: "Browse Menu & Show Screen to Staff",
        heroSubtitle: "Tap any dish to choose On Rice or Side Dish, protein & spice level, then show the large Thai card to our staff.",
        searchPlaceholder: "Search menu... (e.g., Basil, Panang, Fried Rice, Tom Yum)",
        itemsCount: "items",
        emptyTitle: "No matching dishes found",
        emptySub: "Try another keyword or browse all categories",
        viewMenuBtn: "View / Show Staff",
        selectItem: "Select Options",
        addToCart: "Add to Cart",
        cartButton: "Cart",
        cartTitle: "Your Cart",
        cartSubtitle: "Review your order before showing staff",
        cartEmpty: "Your cart is empty",
        cartTotal: "Total",
        showCartToStaff: "Show order to staff",
        removeFromCart: "Remove",
        labelMode: "Choose Style (On Rice / Side Dish)",
        labelVariant: "Choose Protein / Item",
        labelPreparation: "Choose Stir-Fry Style",
        labelTomYumStyle: "Choose Tom Yum Soup Style",
        labelSukiStyle: "Choose Suki Style",
        labelVegetable: "Choose Vegetable",
        badgeRequired: "Menu Price",
        labelSpice: "Spice Level",
        labelAddon: "Extra Toppings",
        labelNote: "Note to Kitchen",
        notePlaceholder: "e.g., No veggies, No MSG...",
        staffCardBadge: "Show this card to staff",
        fullscreenBtn: "Fullscreen for Staff",
        estPriceLabel: "Estimated Price",
        modalCallStaffBtn: "Call Staff",
        modalCloseBtn: "Close",
        fsCallStaffBtn: "Call Staff to Order",
        fsCloseBtn: "Back",
        callStaffTitle: "Calling Staff...",
        callStaffSub: "Please wait a moment or hold up this screen for our staff.",
        closeCallStaffBtn: "Close"
    },
    cn: {
        shopName: "Māma de chúfáng 妈妈的厨房",
        headerCallStaff: "呼叫店员",
        helperBanner: "每道菜名下方均附有橙红色泰文名称，方便您直接向店员展示点餐。",
        heroBadge: "🔥 现点现炒 • 盖饭与单点菜",
        heroTitle: "浏览菜单并向店员展示点餐",
        heroSubtitle: "点击菜品选择盖饭或单点菜、肉类与辣度，生成大字泰文点餐卡直接展示给店员即可。",
        searchPlaceholder: "搜索菜品... (例如：打抛、帕南、炒饭、冬阴功)",
        itemsCount: "项",
        emptyTitle: "未找到相关菜品",
        emptySub: "请尝试其他关键词或查看全部菜品",
        viewMenuBtn: "查看 / 展示给店员",
        selectItem: "选择菜品",
        addToCart: "加入购物车",
        cartButton: "购物车",
        cartTitle: "我的购物车",
        cartSubtitle: "向店员展示前请确认订单",
        cartEmpty: "购物车为空",
        cartTotal: "总计",
        showCartToStaff: "向店员展示订单",
        removeFromCart: "删除",
        labelMode: "选择点餐方式 (盖饭 / 单点菜)",
        labelVariant: "选择肉类 / 款式",
        labelPreparation: "选择炒法",
        labelTomYumStyle: "选择冬阴功汤底",
        labelSukiStyle: "选择泰式火锅方式",
        labelVegetable: "选择蔬菜",
        badgeRequired: "按菜单定价",
        labelSpice: "辣度选择",
        labelAddon: "加料 / 配菜",
        labelNote: "给后厨的备注",
        notePlaceholder: "例如：不要香菜、不放味精...",
        staffCardBadge: "请向店员展示此卡片",
        fullscreenBtn: "全屏展示给店员",
        estPriceLabel: "预估价格",
        modalCallStaffBtn: "呼叫店员",
        modalCloseBtn: "关闭",
        fsCallStaffBtn: "呼叫店员点餐",
        fsCloseBtn: "返回",
        callStaffTitle: "正在呼叫店员...",
        callStaffSub: "请稍候，或向店员展示此屏幕。",
        closeCallStaffBtn: "关闭窗口"
    }
};

const spiceOptionsData = [
    { id: 'none', th: 'ไม่เผ็ด', en: 'Not Spicy', cn: '不辣' },
    { id: 'mild', th: 'เผ็ดน้อย', en: 'Mild', cn: '微辣' },
    { id: 'medium', th: 'เผ็ดกลาง', en: 'Medium', cn: '中辣' },
    { id: 'thai-hot', th: 'เผ็ดมาก', en: 'Thai Spicy', cn: '泰式特辣' }
];

const addonOptionsData = [
    { id: 'fried-egg', th: 'ไข่ดาว', en: 'Fried Egg', cn: '煎荷包蛋', priceAdd: 10 },
    { id: 'omelette', th: 'ไข่เจียว', en: 'Thai Omelette', cn: '泰式煎蛋', priceAdd: 15 },
    { id: 'soft-egg', th: 'ไข่ข้น', en: 'Creamy Egg', cn: '滑嫩蛋', priceAdd: 15 },
    { id: 'extra-rice', th: 'ข้าวเปล่า', en: 'Steamed Rice', cn: '白米饭', priceAdd: 10 }
];

const friedRiceOptionsData = [
    { id: 'regular', th: 'ผัดธรรมดา', en: 'Regular stir-fry', cn: '普通炒法', priceAdd: 0 },
    { id: 'tom-yum', th: 'ผัดต้มยำ', en: 'Tom Yum stir-fry', cn: '冬阴功炒法', priceAdd: 15 },
    { id: 'chili', th: 'ผัดพริก', en: 'Chili stir-fry', cn: '辣椒炒法', priceAdd: 10 }
];

const tomYumOptionsData = [
    { id: 'clear-broth', th: 'น้ำใส', en: 'Clear broth', cn: '清汤', priceAdd: 0 },
    { id: 'creamy-broth', th: 'น้ำข้น', en: 'Creamy broth', cn: '浓汤', priceAdd: 0 }
];

const sukiOptionsData = [
    { id: 'soup', th: 'น้ำ', en: 'Soup', cn: '汤', priceAdd: 0 },
    { id: 'dry', th: 'แห้ง', en: 'Dry', cn: '干炒', priceAdd: 0 }
];

const vegetableOptionsData = [
    { id: 'cabbage', th: 'ผักกาด', en: 'Napa cabbage', cn: '白菜' },
    { id: 'kale', th: 'คะน้า', en: 'Chinese kale', cn: '芥兰' },
    { id: 'morning-glory', th: 'ผักบุ้ง', en: 'Water spinach', cn: '空心菜' }
];

const menuCategoriesData = [
    { id: 'rice', icon: 'utensils', th: 'ข้าว', en: 'Rice', cn: '米饭' },
    { id: 'soup', icon: 'soup', th: 'ซุป', en: 'Soup', cn: '汤品' },
    { id: 'noodles', icon: 'soup', th: 'เส้น', en: 'Noodles', cn: '面类' },
    { id: 'eggs', icon: 'egg', th: 'ไข่', en: 'Eggs', cn: '蛋类' },
    { id: 'fried', icon: 'flame', th: 'ของทอด', en: 'Fried', cn: '油炸类' },
    { id: 'topping', icon: 'plus-circle', th: 'Topping', en: 'Topping', cn: '加料' }
];

const menuCategoryBySourceId = {
    'cat-1': 'rice',
    'cat-2': 'rice',
    'cat-3': 'rice',
    'cat-4': 'rice',
    'cat-5': 'rice',
    'cat-6': 'rice',
    'cat-7': 'soup',
    'cat-8': 'rice',
    'cat-9': 'rice',
    'cat-10': 'rice',
    'cat-11': 'rice',
    'cat-12': 'rice',
    'cat-13': 'noodles',
    'cat-14': 'noodles',
    'cat-15': 'noodles',
    'cat-16': 'noodles',
    'cat-17': 'rice',
    'cat-18': 'rice',
    'cat-19': 'rice',
    'cat-20': 'rice',
    'cat-21': 'rice',
    'cat-22': 'rice',
    'cat-23': 'rice',
    'cat-24': 'fried',
    'cat-25': 'noodles',
    'cat-26': 'noodles',
    'cat-27': 'eggs',
    'cat-28': 'eggs',
    'cat-29': 'eggs',
    'cat-30': 'noodles',
    'cat-31': 'topping'
};

let currentLang = 'th';
let currentCategory = 'rice';
let searchQuery = '';

let activeDish = null;
let selectedMode = 'rice';
let selectedVariant = null;
let selectedSpice = spiceOptionsData[2];
let selectedAddons = [];
let selectedPreparation = null;
let selectedVegetable = null;
let cartItems = [];

function setLanguage(lang) {
    currentLang = lang;

    ['th', 'en', 'cn'].forEach(code => {
        const btn = document.getElementById(`lang-btn-${code}`);
        if (!btn) return;
        const baseClasses = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all";
        btn.className = (code === lang)
            ? `lang-btn-active ${baseClasses}`
            : `lang-btn-inactive ${baseClasses}`;
    });

    const t = uiTranslations[lang];
    document.getElementById('header-shop-name').textContent = t.shopName;
    document.getElementById('header-call-staff-text').textContent = t.headerCallStaff;
    document.getElementById('hero-badge').textContent = t.heroBadge;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-subtitle').textContent = t.heroSubtitle;
    document.getElementById('search-input').placeholder = t.searchPlaceholder;
    document.getElementById('empty-title').textContent = t.emptyTitle;
    document.getElementById('empty-sub').textContent = t.emptySub;
    document.getElementById('cart-button-text').textContent = t.cartButton;
    document.getElementById('cart-title').textContent = t.cartTitle;
    document.getElementById('cart-subtitle').textContent = t.cartSubtitle;
    document.getElementById('cart-total-label').textContent = t.cartTotal;
    document.getElementById('show-cart-to-staff-text').textContent = t.showCartToStaff;

    const helperBanner = document.getElementById('lang-helper-banner');
    if (lang === 'th') {
        helperBanner.classList.add('hidden');
    } else {
        helperBanner.classList.remove('hidden');
        document.getElementById('lang-helper-text').querySelector('span').textContent = t.helperBanner;
    }

    renderCategories();
    renderMenu();
    renderCart();
}

function renderCategories() {
    const container = document.getElementById('category-container');
    container.innerHTML = menuCategoriesData.map(cat => {
        const isActive = cat.id === currentCategory;
        const activeClasses = isActive 
            ? 'bg-brand-orange text-white shadow-md border-brand-orange' 
            : 'bg-white text-stone-700 hover:bg-orange-50 border-stone-200';
        
        const labelText = currentLang === 'th' ? cat.th : `${cat[currentLang]} (${cat.th})`;

        return `
            <button onclick="selectCategory('${cat.id}')" 
                class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${activeClasses}">
                <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
                <span>${labelText}</span>
            </button>
        `;
    }).join('');

    const activeCatObj = menuCategoriesData.find(c => c.id === currentCategory) || menuCategoriesData[0];
    if (activeCatObj) {
        document.getElementById('current-category-title').textContent = activeCatObj[currentLang];
        const subTh = document.getElementById('current-category-th');
        if (currentLang !== 'th') {
            subTh.textContent = `หมวดหมู่ภาษาไทย: ${activeCatObj.th}`;
            subTh.classList.remove('hidden');
        } else {
            subTh.classList.add('hidden');
        }
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function selectCategory(catId) {
    currentCategory = catId;
    renderCategories();
    renderMenu();
}

function handleSearch(val) {
    searchQuery = val.trim().toLowerCase();
    renderMenu();
}

function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('empty-state');
    const count = document.getElementById('menu-count');
    const t = uiTranslations[currentLang];

    const filtered = menuItems.filter(item => {
        const matchesCategory = menuCategoryBySourceId[item.category] === currentCategory;
        const names = Object.values(item.name || {}).filter(Boolean);
        const matchesSearch = !searchQuery || names.some(name => name.toLowerCase().includes(searchQuery));
        return matchesCategory && matchesSearch;
    });

    count.textContent = `${filtered.length} ${t.itemsCount}`;
    emptyState.classList.toggle('hidden', filtered.length > 0);

    grid.innerHTML = filtered.map(item => {
        const name = item.name[currentLang] || item.name.th;
        const description = item.desc[currentLang] || item.desc.th || '';
        const thaiName = currentLang === 'th' ? '' : `<p class="text-sm font-bold text-brand-orange mt-1">${escapeHtml(item.name.th)}</p>`;
        const image = escapeHtml(item.image || '');
        const popularBadge = item.popular
            ? '<span class="absolute top-3 left-3 bg-brand-gold text-brand-dark text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">⭐ แนะนำ</span>'
            : '';

        return `
            <article class="menu-card overflow-hidden flex flex-col">
                <div class="relative h-48 sm:h-52 bg-orange-50 overflow-hidden">
                    <img src="${image}" alt="${escapeHtml(item.name.th)}" data-emoji="${escapeHtml(item.emoji || '🍽️')}"
                        data-title="${escapeHtml(item.name.th)}" loading="lazy"
                        onerror="handleImageFallback(this, this.dataset.emoji, this.dataset.title)"
                        class="menu-card-img w-full h-full object-cover">
                    ${popularBadge}
                    <div class="absolute bottom-2.5 right-2.5 bg-brand-dark/85 text-white px-3 py-1 rounded-xl font-bold text-sm">
                        ฿${item.basePrice}
                    </div>
                </div>
                <div class="p-4 sm:p-5">
                    <h4 class="font-bold text-base sm:text-lg text-brand-dark leading-snug">${escapeHtml(name)}</h4>
                    ${thaiName}
                    <p class="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">${escapeHtml(description)}</p>
                </div>
                <div class="px-4 sm:px-5 pb-4 sm:pb-5 mt-auto">
                    <button type="button" onclick="openCustomizeModal(${item.id})"
                        class="w-full bg-orange-50 hover:bg-brand-orange text-brand-orange hover:text-white border border-brand-orange/30 font-bold text-sm px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                        <i data-lucide="shopping-basket" class="w-4 h-4"></i>
                        <span>${escapeHtml(t.selectItem)}</span>
                    </button>
                </div>
            </article>
        `;
    }).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function getLocalizedText(option) {
    return option && (option[currentLang] || option.th) || '';
}

function getModePrice(dish, mode, variant) {
    const priceFields = { rice: 'ricePrice', dish: 'dishPrice', single: 'singlePrice' };
    const variantPrice = variant && variant[priceFields[mode.mode]];
    if (variantPrice !== null && variantPrice !== undefined) return Number(variantPrice);
    if (mode.price !== null && mode.price !== undefined) return Number(mode.price);
    return Number(dish.basePrice) || 0;
}

const meatTranslationsData = [
    { terms: ['หมูสามชั้น', 'สามชั้น'], en: 'Pork Belly', cn: '五花肉' },
    { terms: ['หมูกรอบ'], en: 'Crispy Pork', cn: '脆皮猪肉' },
    { terms: ['หมูชิ้น'], en: 'Sliced Pork', cn: '猪肉片' },
    { terms: ['หมูสับ'], en: 'Minced Pork', cn: '猪肉末' },
    { terms: ['หมูยอ'], en: 'Vietnamese Pork Sausage', cn: '越南猪肉肠' },
    { terms: ['เนื้อไก่', 'ไก่'], en: 'Chicken', cn: '鸡肉' },
    { terms: ['เนื้อวัว', 'เนื้อ'], en: 'Beef', cn: '牛肉' },
    { terms: ['กุ้ง'], en: 'Shrimp', cn: '虾' },
    { terms: ['ปลาหมึก'], en: 'Squid', cn: '鱿鱼' },
    { terms: ['ปลา'], en: 'Fish', cn: '鱼' },
    { terms: ['ไส้กรอก'], en: 'Sausage', cn: '香肠' },
    { terms: ['ทะเล'], en: 'Seafood', cn: '海鲜' },
    { terms: ['หมู'], en: 'Pork', cn: '猪肉' }
];

function getVariantMeatTranslation(variant, language = currentLang) {
    if (language === 'th') return '';
    const translation = meatTranslationsData.find(entry =>
        entry.terms.some(term => variant.th.includes(term))
    );
    if (!translation) return '';

    const localizedLabel = translation[language];
    const localizedVariant = variant[language] || variant.th;
    if (localizedVariant !== variant.th && localizedVariant.toLowerCase().includes(localizedLabel.toLowerCase())) {
        return '';
    }
    return localizedLabel;
}

function getLocalizedVariantText(variant, language) {
    const name = variant[language] || variant.th;
    const meatTranslation = getVariantMeatTranslation(variant, language);
    return meatTranslation ? `${name} (${meatTranslation})` : name;
}

function getDishVariants(dish) {
    const splitRules = [
        {
            pattern: /หมูชิ้น\s*\/\s*หมูสับ/,
            options: [
                { suffix: 'pork-slices', label: 'หมูชิ้น' },
                { suffix: 'minced-pork', label: 'หมูสับ' }
            ]
        },
        {
            pattern: /หมูกรอบ\s*\/\s*สามชั้น/,
            options: [
                { suffix: 'crispy-pork', label: 'หมูกรอบ' },
                { suffix: 'pork-belly', label: 'สามชั้น' }
            ]
        }
    ];

    return (dish.variants || []).flatMap(variant => {
        const rule = splitRules.find(candidate => candidate.pattern.test(variant.th));
        if (!rule) return [variant];

        return rule.options.map(option => ({
            ...variant,
            id: `${variant.id}-${option.suffix}`,
            th: variant.th.replace(rule.pattern, option.label),
            en: (variant.en || variant.th).replace(rule.pattern, option.label),
            cn: (variant.cn || variant.th).replace(rule.pattern, option.label)
        }));
    });
}

function hasSpiceOptions(dish) {
    return Boolean(dish && dish.hasSpice && dish.category !== 'cat-7');
}

function hasAddonOptions(dish) {
    return Boolean(dish && dish.hasAddon && dish.category !== 'cat-7');
}

function getPreparationOptions(dish) {
    if (!dish) return [];
    if (dish.category === 'cat-12') return friedRiceOptionsData;
    if (dish.category === 'cat-7' && dish.name.th.includes('ต้มยำ')) return tomYumOptionsData;
    if (dish.category === 'cat-15') return sukiOptionsData;
    return [];
}

function getPreparationLabel(dish) {
    const t = uiTranslations[currentLang];
    if (dish.category === 'cat-7') return t.labelTomYumStyle;
    if (dish.category === 'cat-15') return t.labelSukiStyle;
    return t.labelPreparation;
}

function getAvailableSpiceOptions() {
    if (!hasSpiceOptions(activeDish)) return [];
    const noSpiceCategories = ['cat-1', 'cat-2', 'cat-3', 'cat-4'];
    return noSpiceCategories.includes(activeDish.category)
        ? spiceOptionsData.filter(option => option.id !== 'none')
        : spiceOptionsData;
}

function openCustomizeModal(dishId) {
    activeDish = menuItems.find(item => String(item.id) === String(dishId));
    if (!activeDish) return;

    const modes = activeDish.servingModes || [];
    selectedMode = modes.length ? modes[0].mode : 'single';
    const variants = getDishVariants(activeDish);
    selectedVariant = variants.length ? variants[0] : null;
    selectedSpice = spiceOptionsData[2];
    selectedAddons = [];
    const preparationOptions = getPreparationOptions(activeDish);
    selectedPreparation = preparationOptions.length ? preparationOptions[0] : null;
    selectedVegetable = activeDish.category === 'cat-6' ? vegetableOptionsData[0] : null;

    const noteInput = document.getElementById('modal-note-input');
    noteInput.value = '';
    noteInput.placeholder = uiTranslations[currentLang].notePlaceholder;
    document.getElementById('modal-dish-title').textContent = getLocalizedText(activeDish.name);
    document.getElementById('modal-dish-th').textContent = activeDish.name.th;
    document.getElementById('modal-dish-desc').textContent = getLocalizedText(activeDish.desc);

    const image = document.getElementById('modal-dish-img');
    image.src = activeDish.image || '';
    image.alt = activeDish.name.th;
    image.onerror = () => handleImageFallback(image, activeDish.emoji, activeDish.name.th);

    const t = uiTranslations[currentLang];
    document.getElementById('label-mode').textContent = t.labelMode;
    document.getElementById('label-variant').textContent = t.labelVariant;
    document.getElementById('label-preparation').textContent = getPreparationLabel(activeDish);
    document.getElementById('label-vegetable').textContent = t.labelVegetable;
    document.getElementById('label-spice').textContent = t.labelSpice;
    document.getElementById('label-addon').textContent = t.labelAddon;
    document.getElementById('label-note').textContent = t.labelNote;
    document.getElementById('btn-add-to-cart').textContent = t.addToCart;

    document.getElementById('mode-selection-group').classList.toggle('hidden', modes.length < 2);
    document.getElementById('variant-selection-group').classList.toggle('hidden', !selectedVariant);
    document.getElementById('preparation-selection-group').classList.toggle('hidden', !preparationOptions.length);
    document.getElementById('vegetable-selection-group').classList.toggle('hidden', activeDish.category !== 'cat-6');
    document.getElementById('spice-selection-group').classList.toggle('hidden', !hasSpiceOptions(activeDish));
    document.getElementById('addon-selection-group').classList.toggle('hidden', !hasAddonOptions(activeDish));

    renderModalOptions();
    updateStaffPreviewCard();

    const modal = document.getElementById('customize-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeCustomizeModal() {
    const modal = document.getElementById('customize-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function renderModalOptions() {
    if (!activeDish) return;

    const modes = activeDish.servingModes || [];
    document.getElementById('mode-options').innerHTML = modes.map(mode => `
        <button type="button" onclick="selectMode('${escapeHtml(mode.mode)}')"
            class="option-btn ${mode.mode === selectedMode ? 'option-btn-selected' : ''} border border-stone-200 rounded-xl p-3 text-left text-sm font-semibold">
            ${escapeHtml(getLocalizedText(mode))}
        </button>
    `).join('');

    const variants = getDishVariants(activeDish);
    document.getElementById('variant-options').innerHTML = variants.map(variant => {
        const meatTranslation = getVariantMeatTranslation(variant);
        return `
            <button type="button" onclick="selectVariant('${escapeHtml(variant.id)}')"
                class="option-btn ${selectedVariant && variant.id === selectedVariant.id ? 'option-btn-selected' : ''} border border-stone-200 rounded-xl p-3 text-left text-sm font-semibold">
                <span class="block">${escapeHtml(getLocalizedText(variant))}</span>
                ${meatTranslation ? `<span class="block text-xs font-medium text-stone-500 mt-1">${escapeHtml(meatTranslation)}</span>` : ''}
            </button>
        `;
    }).join('');

    document.getElementById('preparation-options').innerHTML = getPreparationOptions(activeDish).map(option => `
        <button type="button" onclick="selectPreparation('${option.id}')"
            class="option-btn ${selectedPreparation && option.id === selectedPreparation.id ? 'option-btn-selected' : ''} border border-stone-200 rounded-xl p-3 text-left text-sm font-semibold">
            <span class="block">${escapeHtml(getLocalizedText(option))}</span>
            <span class="block text-xs text-stone-500 mt-1">+฿${option.priceAdd}</span>
        </button>
    `).join('');

    document.getElementById('vegetable-options').innerHTML = vegetableOptionsData.map(option => `
        <button type="button" onclick="selectVegetable('${option.id}')"
            class="option-btn ${selectedVegetable && option.id === selectedVegetable.id ? 'option-btn-selected' : ''} border border-stone-200 rounded-xl p-3 text-left text-sm font-semibold">
            ${escapeHtml(getLocalizedText(option))}
        </button>
    `).join('');

    document.getElementById('spice-options').innerHTML = getAvailableSpiceOptions().map(spice => `
        <button type="button" onclick="selectSpice('${spice.id}')"
            class="option-btn ${selectedSpice.id === spice.id ? 'option-btn-selected' : ''} border border-stone-200 rounded-xl p-2 text-xs font-semibold">
            ${escapeHtml(getLocalizedText(spice))}
        </button>
    `).join('');

    document.getElementById('addon-options').innerHTML = addonOptionsData.map(addon => {
        const selected = selectedAddons.some(item => item.id === addon.id);
        return `
            <button type="button" onclick="toggleAddon('${addon.id}')" aria-pressed="${selected}"
                class="option-btn ${selected ? 'option-btn-selected' : ''} w-full border border-stone-200 rounded-xl px-3 py-2.5 text-left text-sm flex items-center justify-between">
                <span>${escapeHtml(getLocalizedText(addon))}</span>
                <span class="font-bold">+฿${addon.priceAdd}</span>
            </button>
        `;
    }).join('');
}

function selectPreparation(optionId) {
    selectedPreparation = getPreparationOptions(activeDish).find(option => option.id === optionId) || null;
    renderModalOptions();
    updateStaffPreviewCard();
}

function selectVegetable(optionId) {
    selectedVegetable = vegetableOptionsData.find(option => option.id === optionId) || null;
    renderModalOptions();
    updateStaffPreviewCard();
}

function selectMode(modeId) {
    selectedMode = modeId;
    renderModalOptions();
    updateStaffPreviewCard();
}

function selectVariant(variantId) {
    selectedVariant = getDishVariants(activeDish).find(item => String(item.id) === String(variantId)) || null;
    renderModalOptions();
    updateStaffPreviewCard();
}

function selectSpice(spiceId) {
    const availableOptions = getAvailableSpiceOptions();
    selectedSpice = availableOptions.find(item => item.id === spiceId)
        || availableOptions.find(item => item.id === 'medium')
        || availableOptions[0]
        || null;
    renderModalOptions();
    updateStaffPreviewCard();
}

function toggleAddon(addonId) {
    const addon = addonOptionsData.find(item => item.id === addonId);
    if (!addon) return;

    const index = selectedAddons.findIndex(item => item.id === addonId);
    if (index >= 0) selectedAddons.splice(index, 1);
    else selectedAddons.push(addon);
    renderModalOptions();
    updateStaffPreviewCard();
}

function getSelectedMode() {
    return activeDish && (activeDish.servingModes || []).find(mode => mode.mode === selectedMode);
}

function calculateUnitPrice() {
    if (!activeDish) return 0;
    const mode = getSelectedMode() || { mode: selectedMode };
    const basePrice = getModePrice(activeDish, mode, selectedVariant);
    const addonPrice = hasAddonOptions(activeDish)
        ? selectedAddons.reduce((total, addon) => total + Number(addon.priceAdd || 0), 0)
        : 0;
    const preparationPrice = selectedPreparation
        ? Number(selectedPreparation.priceAdd || 0)
        : 0;
    return basePrice + addonPrice + preparationPrice;
}

function buildThaiOrderSentence() {
    if (!activeDish) return '';
    const details = [activeDish.name.th];
    const mode = getSelectedMode();
    if (mode) details.push(mode.th);
    if (selectedVariant) details.push(selectedVariant.th);
    if (selectedPreparation) details.push(selectedPreparation.th);
    if (selectedVegetable) details.push(selectedVegetable.th);
    if (hasSpiceOptions(activeDish) && selectedSpice) details.push(selectedSpice.th);
    if (hasAddonOptions(activeDish) && selectedAddons.length) details.push(selectedAddons.map(addon => addon.th).join(' + '));
    return details.filter(Boolean).join(' • ');
}

function updateStaffPreviewCard() {
    if (!activeDish) return;
    document.getElementById('live-thai-summary').textContent = buildThaiOrderSentence();
    document.getElementById('modal-total-price').textContent = `฿${calculateUnitPrice()}`;

    const note = document.getElementById('modal-note-input').value.trim();
    const noteElement = document.getElementById('live-thai-note');
    noteElement.textContent = note ? `หมายเหตุ: ${note}` : '';
    noteElement.classList.toggle('hidden', !note);
}

function createActiveCartItem() {
    const mode = getSelectedMode();
    const note = document.getElementById('modal-note-input').value.trim();
    const addonIds = selectedAddons.map(addon => addon.id).sort();
    const key = JSON.stringify([
        activeDish.id,
        selectedMode,
        selectedVariant && selectedVariant.id,
        hasSpiceOptions(activeDish) && selectedSpice ? selectedSpice.id : null,
        selectedPreparation && selectedPreparation.id,
        selectedVegetable && selectedVegetable.id,
        addonIds,
        note
    ]);

    return {
        key,
        dish: activeDish,
        mode,
        variant: selectedVariant,
        spice: hasSpiceOptions(activeDish) ? selectedSpice : null,
        preparation: selectedPreparation,
        vegetable: activeDish.category === 'cat-6' ? selectedVegetable : null,
        addons: hasAddonOptions(activeDish) ? [...selectedAddons] : [],
        note,
        unitPrice: calculateUnitPrice(),
        quantity: 1
    };
}

function addActiveDishToCart() {
    if (!activeDish) return;

    const newItem = createActiveCartItem();
    const existingItem = cartItems.find(item => item.key === newItem.key);
    if (existingItem) existingItem.quantity += 1;
    else cartItems.push(newItem);

    renderCart();
    closeCustomizeModal();
}

function getCartTotal() {
    return cartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}

function getCartItemDetails(item, language) {
    const details = [];
    if (item.mode) details.push(item.mode[language] || item.mode.th);
    if (item.variant) details.push(getLocalizedVariantText(item.variant, language));
    if (item.preparation) details.push(item.preparation[language] || item.preparation.th);
    if (item.vegetable) details.push(item.vegetable[language] || item.vegetable.th);
    if (item.spice) details.push(item.spice[language] || item.spice.th);
    if (item.addons.length) {
        details.push(item.addons.map(addon => addon[language] || addon.th).join(' + '));
    }
    return details.filter(Boolean).join(' • ');
}

function renderCart() {
    const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const button = document.getElementById('open-cart-button');
    button.hidden = itemCount === 0;
    document.getElementById('cart-item-count').textContent = itemCount;
    document.getElementById('cart-total-price').textContent = `฿${getCartTotal()}`;
    document.getElementById('show-cart-to-staff').disabled = cartItems.length === 0;

    const list = document.getElementById('cart-items-list');
    if (!cartItems.length) {
        list.innerHTML = `<p class="text-center text-stone-500 py-10">${escapeHtml(uiTranslations[currentLang].cartEmpty)}</p>`;
        return;
    }

    list.innerHTML = cartItems.map((item, index) => `
        <article class="border border-stone-200 rounded-2xl p-3.5">
            <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                    <h4 class="font-bold text-brand-dark">${escapeHtml(item.dish.name[currentLang] || item.dish.name.th)}</h4>
                    <p class="text-xs text-stone-500 mt-1">${escapeHtml(getCartItemDetails(item, currentLang))}</p>
                    ${item.note ? `<p class="text-xs text-red-600 mt-1">หมายเหตุ: ${escapeHtml(item.note)}</p>` : ''}
                    <p class="text-sm font-bold text-brand-orange mt-2">฿${item.unitPrice} × ${item.quantity} = ฿${item.unitPrice * item.quantity}</p>
                </div>
                <button type="button" onclick="removeCartItem(${index})"
                    class="text-xs font-semibold text-red-600 hover:text-red-800 shrink-0">${escapeHtml(uiTranslations[currentLang].removeFromCart)}</button>
            </div>
            <div class="flex items-center gap-2 mt-3">
                <button type="button" onclick="changeCartQuantity(${index}, -1)" aria-label="ลดจำนวน"
                    class="w-9 h-9 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold">−</button>
                <span class="w-8 text-center font-bold">${item.quantity}</span>
                <button type="button" onclick="changeCartQuantity(${index}, 1)" aria-label="เพิ่มจำนวน"
                    class="w-9 h-9 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold">+</button>
            </div>
        </article>
    `).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function changeCartQuantity(index, amount) {
    const item = cartItems[index];
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) cartItems.splice(index, 1);
    renderCart();
}

function removeCartItem(index) {
    if (index < 0 || index >= cartItems.length) return;
    cartItems.splice(index, 1);
    renderCart();
}

function openCartModal() {
    renderCart();
    const modal = document.getElementById('cart-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function formatStaffOrderItem(item, index) {
    const details = getCartItemDetails(item, 'th');
    const note = item.note ? `\n   หมายเหตุ: ${item.note}` : '';
    return `${index + 1}. ${item.dish.name.th}${details ? `\n   ${details}` : ''}\n   จำนวน ${item.quantity} × ฿${item.unitPrice} = ฿${item.unitPrice * item.quantity}${note}`;
}

function openFullscreenStaffCard() {
    const order = cartItems.length ? cartItems : (activeDish ? [createActiveCartItem()] : []);
    if (!order.length) return;

    const total = order.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    document.getElementById('fullscreen-thai-text').textContent = order.map(formatStaffOrderItem).join('\n\n');
    document.getElementById('fullscreen-thai-price').textContent = `฿${total}`;
    document.getElementById('fullscreen-thai-note').classList.add('hidden');

    const modal = document.getElementById('fullscreen-staff-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function showCartToStaff() {
    if (!cartItems.length) return;
    closeCartModal();
    openFullscreenStaffCard();
}

function closeFullscreenStaffCard() {
    const modal = document.getElementById('fullscreen-staff-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function openCallStaffModal(includeCurrentDish = false) {
    const t = uiTranslations[currentLang];
    document.getElementById('call-staff-title').textContent = t.callStaffTitle;
    document.getElementById('call-staff-sub').textContent = t.callStaffSub;
    document.getElementById('btn-close-call-staff').textContent = t.closeCallStaffBtn;

    const dishBox = document.getElementById('call-staff-dish-box');
    const dishText = document.getElementById('call-staff-dish-text');
    const order = cartItems.length ? cartItems : (activeDish && includeCurrentDish ? [createActiveCartItem()] : []);
    if (includeCurrentDish && order.length) {
        dishText.textContent = order.map(formatStaffOrderItem).join('\n\n');
        dishBox.classList.remove('hidden');
    } else {
        dishBox.classList.add('hidden');
    }

    const modal = document.getElementById('call-staff-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeCallStaffModal() {
    const modal = document.getElementById('call-staff-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function handleImageFallback(imgEl, emoji, titleTh) {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
            <rect width="600" height="400" fill="#ffedd5"/>
            <text x="50%" y="44%" dominant-baseline="middle" text-anchor="middle" font-size="84">${emoji || '🍽️'}</text>
            <text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle" font-family="Prompt, sans-serif" font-size="24" font-weight="bold" fill="#9a3412">${escapeHtml(titleTh)}</text>
        </svg>
    `;
    imgEl.onerror = null;
    imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

window.onload = function() {
    setLanguage('th');
    if (typeof lucide !== 'undefined') lucide.createIcons();
};