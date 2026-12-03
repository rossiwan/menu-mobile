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
// ส่วนที่ 1: ข้อมูลเมนูอาหาร (menuItems)
// * ไว้บนสุดเพื่อให้เจ้าของร้านแก้ไขราคา เปลี่ยนรูปภาพ หรือเพิ่มเมนูได้ง่ายที่สุด *
// =========================================================================
const menuItems = [
    {
        id: 1,
        category: 'stir-fried',
        basePrice: 60,
        popular: true,
        emoji: '🌿',
        hasMeat: true,
        hasSpice: true,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ผัดกะเพรา (ราดข้าว)',
            en: 'Stir-Fried Holy Basil on Rice (Pad Kra Pao)',
            cn: '泰式打抛叶炒肉盖饭'
        },
        desc: {
            th: 'เมนูยอดฮิตอันดับ 1 ผัดพริกกระเทียมหอมใบกะเพราแท้ รสจัดจ้านถึงเครื่อง',
            en: 'Thailand’s #1 street food dish wok-fried with fresh holy basil, chili, and garlic.',
            cn: '泰国国民第一美食，新鲜圣罗勒叶搭配蒜末辣椒大火爆炒，香气扑鼻。'
        }
    },
    {
        id: 2,
        category: 'single-dish',
        basePrice: 60,
        popular: true,
        emoji: '🍳',
        hasMeat: true,
        hasSpice: false,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ข้าวผัดโบราณ',
            en: 'Classic Thai Fried Rice (Khao Pad)',
            cn: '泰式传统炒饭'
        },
        desc: {
            th: 'ข้าวหอมมะลิผัดไฟแรง หอมกลิ่นกระทะ ใส่ไข่ คะน้า มะเขือเทศ เสิร์ฟพร้อมมะนาว',
            en: 'Wok-fried jasmine rice with egg, Chinese kale, tomatoes, served with fresh lime.',
            cn: '大火快炒泰国茉莉香米，配鸡蛋、芥兰和番茄，附赠青柠与辣椒鱼露。'
        }
    },
    {
        id: 3,
        category: 'stir-fried',
        basePrice: 75,
        popular: true,
        emoji: '🥬',
        hasMeat: false,
        hasSpice: true,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1606850780554-b55ea4dd0b70?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'คะน้าหมูกรอบ (ราดข้าว)',
            en: 'Stir-Fried Crispy Pork with Chinese Kale',
            cn: '脆皮五花肉炒芥兰盖饭'
        },
        desc: {
            th: 'หมูกรอบหนังฟูกรอบ ผัดน้ำมันหอยกับยอดคะน้าอ่อนและพริกกระเทียม',
            en: 'Crunchy roasted pork belly wok-tossed with tender Chinese kale in savory oyster sauce.',
            cn: '皮脆肉嫩的烧肉搭配嫩芥兰，用蚝油蒜蓉大火爆炒。'
        }
    },
    {
        id: 4,
        category: 'single-dish',
        basePrice: 65,
        popular: false,
        emoji: '🍜',
        hasMeat: true,
        hasSpice: false,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ผัดซีอิ๊วเส้นใหญ่',
            en: 'Stir-Fried Wide Noodles with Soy Sauce (Pad See Ew)',
            cn: '泰式酱油炒宽河粉'
        },
        desc: {
            th: 'เส้นใหญ่ผัดซีอิ๊วดำหอมกลิ่นคั่วกระทะ ใส่ไข่และยอดคะน้ากรอบๆ',
            en: 'Wide rice noodles wok-seared with sweet dark soy sauce, egg, and crunchy Chinese broccoli.',
            cn: '宽河粉配甜黑酱油大火炒出锅气，加入鸡蛋和脆嫩芥兰。'
        }
    },
    {
        id: 5,
        category: 'soup-curry',
        basePrice: 120,
        popular: true,
        emoji: '🦐',
        hasMeat: false,
        hasSpice: true,
        hasAddon: false,
        image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ต้มยำกุ้งน้ำข้น (เป็นกับข้าว)',
            en: 'Creamy Tom Yum Goong (Spicy Prawn Soup)',
            cn: '泰式浓汤冬阴功虾汤'
        },
        desc: {
            th: 'ต้มยำกุ้งตัวโต หอมเครื่องสมุนไพร ข่า ตะไคร้ ใบมะกรูด รสเปรี้ยวเผ็ดกลมกล่อม',
            en: 'Iconic hot and sour Thai soup infused with lemongrass, galangal, kaffir lime leaves, and prawns.',
            cn: '招牌酸辣虾汤，融入香茅、南姜、青柠叶等泰式香料，酸辣浓郁。'
        }
    },
    {
        id: 6,
        category: 'stir-fried',
        basePrice: 65,
        popular: false,
        emoji: '🌶️',
        hasMeat: true,
        hasSpice: true,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ผัดพริกแกงถั่วฝักยาว (ราดข้าว)',
            en: 'Stir-Fried Red Curry Paste with String Beans',
            cn: '泰式红咖喱炒四季豆盖饭'
        },
        desc: {
            th: 'พริกแกงรสเข้มข้น ผัดกับถั่วฝักยาวกรอบๆ และใบมะกรูดซอย หอมเครื่องแกงถึงใจ',
            en: 'Wok-fried rich red curry paste with crunchy string beans and kaffir lime leaves.',
            cn: '泰式红咖喱酱爆炒脆嫩四季豆，搭配青柠叶丝，香辣下饭。'
        }
    },
    {
        id: 7,
        category: 'fried',
        basePrice: 70,
        popular: true,
        emoji: '🍳',
        hasMeat: false,
        hasSpice: false,
        hasAddon: false,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ข้าวไข่เจียวหมูสับทรงเครื่อง',
            en: 'Crispy Thai Minced Pork Omelette on Rice',
            cn: '泰式肉末炸蛋盖饭'
        },
        desc: {
            th: 'ไข่เจียวฟูกรอบนอกนุ่มใน ใส่หมูสับและหอมใหญ่ เสิร์ฟพร้อมซอสพริกศรีราชา',
            en: 'Fluffy, crispy-edged Thai omelette stuffed with minced pork, served over rice with chili sauce.',
            cn: '外酥里嫩的泰式蓬松煎蛋，内含鲜香肉末，配泰式甜辣酱。'
        }
    },
    {
        id: 8,
        category: 'soup-curry',
        basePrice: 65,
        popular: false,
        emoji: '🍲',
        hasMeat: true,
        hasSpice: true,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'สุกี้น้ำ / สุกี้แห้ง ทรงเครื่อง',
            en: 'Thai Sukiyaki (Soup or Stir-Fried Glass Noodles)',
            cn: '泰式寿喜烧 (汤粉 / 干炒粉丝)'
        },
        desc: {
            th: 'วุ้นเส้นเหนียวนุ่ม ผักบุ้ง ผักกาดขาว ไข่ไก่ ราดน้ำจิ้มสุกี้เต้าหู้ยี้สูตรเด็ดของทางร้าน',
            en: 'Glass noodles with morning glory, napa cabbage, egg, and our signature fermented tofu suki sauce.',
            cn: '劲道粉丝搭配空心菜、白菜和鸡蛋，淋上秘制泰式腐乳寿喜酱。'
        }
    },
    {
        id: 9,
        category: 'fried',
        basePrice: 60,
        popular: false,
        emoji: '🧄',
        hasMeat: true,
        hasSpice: false,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ทอดกระเทียมพริกไทย (ราดข้าว)',
            en: 'Garlic & Pepper Stir-Fry on Rice',
            cn: '蒜香黑胡椒炒肉盖饭'
        },
        desc: {
            th: 'หมักซอสสูตรพิเศษ ทอดจนหอมกระเทียมเจียวกรอบๆ ทานคู่ซอสพริกเข้ากันสุดๆ',
            en: 'Savory meat stir-fried with abundant crispy garlic and white pepper over steamed jasmine rice.',
            cn: '秘制酱料腌制，搭配大量金黄炸蒜蓉与白胡椒爆炒，蒜香十足。'
        }
    },
    {
        id: 10,
        category: 'drinks',
        basePrice: 35,
        popular: true,
        emoji: '🧋',
        hasMeat: false,
        hasSpice: false,
        hasAddon: false,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ชาไทยเย็นโบราณ',
            en: 'Traditional Thai Iced Tea (Cha Yen)',
            cn: '经典泰式冰奶茶'
        },
        desc: {
            th: 'ชาใต้แท้ชงสด หอมเข้มข้น หวานมันกำลังดี ดับเผ็ดได้อย่างดีเยี่ยม',
            en: 'Sweet and creamy brewed Thai black tea topped with evaporated milk over ice.',
            cn: '正宗泰南红茶现煮，茶香浓郁丝滑，解辣必备饮品。'
        }
    },
    {
        id: 11,
        category: 'dish',
        basePrice: 80,
        popular: true,
        emoji: '🌿',
        hasMeat: true,
        hasSpice: true,
        hasAddon: true,
        image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'กะเพรา (กับข้าว)',
            en: 'Stir-Fried Holy Basil (Dish)',
            cn: '罗勒叶炒肉 (单点菜)'
        },
        desc: {
            th: 'ผัดกะเพราจานใหญ่สำหรับทานกับข้าวสวย เลือกเนื้อสัตว์และระดับความเผ็ดได้ตามชอบ',
            en: 'A la carte holy basil stir-fry for sharing. Choose your meat and spice level.',
            cn: '大份罗勒叶炒肉，适合配白米饭，可选肉类和辣度'
        }
    },
    {
        id: 12,
        category: 'dish',
        basePrice: 100,
        popular: true,
        emoji: '🥜',
        hasMeat: false,
        hasSpice: true,
        hasAddon: false,
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
        name: {
            th: 'ไก่ผัดเม็ดมะม่วงหิมพานต์ (กับข้าว)',
            en: 'Stir-Fried Chicken with Cashew Nuts (Dish)',
            cn: '腰果鸡丁 (单点菜)'
        },
        desc: {
            th: 'เนื้อไก่ทอดกรอบนอกนุ่มใน ผัดซอสสามรสกลมกล่อมพร้อมเม็ดมะม่วงหิมพานต์และพริกแห้ง',
            en: 'Crispy chicken stir-fried in sweet & savory sauce with roasted cashew nuts and dried chili.',
            cn: '外酥里嫩鸡肉配香脆腰果与干辣椒，酸甜咸香下饭菜'
        }
    }
];


// =========================================================================
// ส่วนที่ 2: คำแปลภาษา UI และตัวเลือกสเปก (TH / EN / CN)
// =========================================================================
const uiTranslations = {
    th: {
        shopName: "ครัวตามสั่ง แซ่บเวอร์",
        shopSub: "เมนูดูและยื่นให้พนักงาน • โต๊ะที่ 05",
        headerCallStaff: "เรียกพนักงาน",
        helperBanner: "",
        heroBadge: "🔥 ผัดสดใหม่ จานต่อจาน",
        heroTitle: "เลือกเมนูที่ชอบ แล้วยื่นหน้าจอให้พนักงานได้เลย",
        heroSubtitle: "กดที่เมนูเพื่อเลือกเนื้อสัตว์ ระดับความเผ็ด และสร้างการ์ดภาษาไทยตัวใหญ่สำหรับยื่นให้พนักงานจดออเดอร์",
        searchPlaceholder: "ค้นหาเมนูอาหาร... (เช่น กะเพรา, ข้าวผัด, ต้มยำ)",
        itemsCount: "รายการ",
        emptyTitle: "ไม่พบเมนูที่ค้นหา",
        emptySub: "ลองค้นหาด้วยคำอื่น หรือเลือกดูจากหมวดหมู่ทั้งหมด",
        viewMenuBtn: "เลือกดู / ยื่นให้พนักงาน",
        labelMeat: "เลือกเนื้อสัตว์",
        badgeRequired: "เลือกสเปก",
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
        shopName: "ZabVer Made-to-Order",
        shopSub: "ครัวตามสั่ง แซ่บเวอร์ • Table 05",
        headerCallStaff: "Call Staff",
        helperBanner: "Thai dish names are always shown below each title in terracotta orange so you can easily show them to our staff.",
        heroBadge: "🔥 Freshly Wok-Fried to Order",
        heroTitle: "Browse Menu & Show Screen to Staff",
        heroSubtitle: "Tap any dish to choose protein & spice level, then show the large Thai summary card to our staff.",
        searchPlaceholder: "Search menu... (e.g., Basil, Fried Rice, Tom Yum)",
        itemsCount: "dishes",
        emptyTitle: "No matching dishes found",
        emptySub: "Try another keyword or browse all categories",
        viewMenuBtn: "View / Show Staff",
        labelMeat: "Choose Protein",
        badgeRequired: "Customize",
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
        shopName: "แซ่บเวอร์ 泰式现炒厨房",
        shopSub: "ครัวตามสั่ง แซ่บเวอร์ • 05号桌 (Table 05)",
        headerCallStaff: "呼叫店员",
        helperBanner: "每道菜名下方均附有橙红色泰文名称，方便您直接向店员展示点餐。",
        heroBadge: "🔥 现点现炒 • 正宗泰味",
        heroTitle: "浏览菜单并向店员展示点餐",
        heroSubtitle: "点击菜品选择肉类与辣度，生成大字泰文点餐卡直接展示给店员即可。",
        searchPlaceholder: "搜索菜品... (例如：打抛、炒饭、冬阴功)",
        itemsCount: "道菜",
        emptyTitle: "未找到相关菜品",
        emptySub: "请尝试其他关键词或查看全部菜品",
        viewMenuBtn: "查看 / 展示给店员",
        labelMeat: "选择肉类",
        badgeRequired: "可定制",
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

const categories = [
    { id: 'all', icon: 'layout-grid', th: 'ทั้งหมด', en: 'All Menu', cn: '全部菜品' },
    { id: 'dish', icon: 'utensils-crossed', th: 'กับข้าว', en: 'Side Dishes', cn: '单点炒菜' },
    { id: 'stir-fried', icon: 'flame', th: 'เมนูผัด', en: 'Stir-Fried', cn: '泰式小炒' },
    { id: 'single-dish', icon: 'utensils', th: 'จานเดียว / ข้าวผัด', en: 'Fried Rice & Noodles', cn: '炒饭 / 炒粉' },
    { id: 'fried', icon: 'sparkles', th: 'เมนูทอด', en: 'Fried Dishes', cn: '香炸美食' },
    { id: 'soup-curry', icon: 'soup', th: 'ต้ม / แกง / สุกี้', en: 'Soups & Suki', cn: '汤品 / 寿喜烧' },
    { id: 'drinks', icon: 'cup-soda', th: 'เครื่องดื่ม', en: 'Drinks', cn: '饮品' }
];

const meatOptionsData = [
    { id: 'minced-pork', th: 'หมูสับ', en: 'Minced Pork', cn: '猪肉末', priceAdd: 0 },
    { id: 'sliced-pork', th: 'หมูชิ้น', en: 'Sliced Pork', cn: '猪肉片', priceAdd: 0 },
    { id: 'chicken', th: 'ไก่', en: 'Chicken', cn: '鸡肉', priceAdd: 0 },
    { id: 'crispy-pork', th: 'หมูกรอบ', en: 'Crispy Pork', cn: '脆皮五花肉', priceAdd: 15 },
    { id: 'seafood', th: 'ทะเล (กุ้ง+หมึก)', en: 'Seafood', cn: '海鲜 (虾+鱿鱼)', priceAdd: 20 },
    { id: 'beef', th: 'เนื้อ', en: 'Beef', cn: '牛肉', priceAdd: 20 }
];

const spiceOptionsData = [
    { id: 'none', th: 'ไม่เผ็ด', en: 'Not Spicy', cn: '不辣' },
    { id: 'mild', th: 'เผ็ดน้อย', en: 'Mild', cn: '微辣' },
    { id: 'medium', th: 'เผ็ดกลาง', en: 'Medium', cn: '中辣' },
    { id: 'thai-hot', th: 'เผ็ดมาก', en: 'Thai Spicy', cn: '泰式特辣' }
];

const addonOptionsData = [
    { id: 'fried-egg', th: 'เพิ่มไข่ดาว', en: '+ Fried Egg', cn: '+ 煎荷包蛋', priceAdd: 10 },
    { id: 'omelette', th: 'เพิ่มไข่เจียว', en: '+ Thai Omelette', cn: '+ 泰式煎蛋', priceAdd: 15 },
    { id: 'extra-rice', th: 'พิเศษ (เพิ่มข้าว+กับ)', en: 'Extra Portion', cn: '加大份量', priceAdd: 15 }
];

// ตัวแปรสถานะปัจจุบัน
let currentLang = 'th';
let currentCategory = 'all';
let searchQuery = '';

let activeDish = null;
let selectedMeat = meatOptionsData[0];
let selectedSpice = spiceOptionsData[2];
let selectedAddons = [];


// =========================================================================
// ส่วนที่ 3: ฟังก์ชันแสดงผลและสลับภาษา (Language Switcher & Menu Rendering)
// =========================================================================
function setLanguage(lang) {
    currentLang = lang;

    // อัปเดตสถานะปุ่มเลือกทั้ง 3 ภาษา
    ['th', 'en', 'cn'].forEach(code => {
        const btn = document.getElementById(`lang-btn-${code}`);
        if (!btn) return;
        const baseClasses = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all";
        btn.className = (code === lang)
            ? `lang-btn-active ${baseClasses}`
            : `lang-btn-inactive ${baseClasses}`;
    });

    const t = uiTranslations[lang];

    // อัปเดตข้อความบนหน้าเว็บตามภาษาที่เลือก
    document.getElementById('header-shop-name').textContent = t.shopName;
    document.getElementById('header-shop-sub').textContent = t.shopSub;
    document.getElementById('header-call-staff-text').textContent = t.headerCallStaff;
    document.getElementById('hero-badge').textContent = t.heroBadge;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-subtitle').textContent = t.heroSubtitle;
    document.getElementById('search-input').placeholder = t.searchPlaceholder;
    document.getElementById('empty-title').textContent = t.emptyTitle;
    document.getElementById('empty-sub').textContent = t.emptySub;

    // แถบแจ้งเตือนภาษาไทยกำกับ (ซ่อนเมื่อเลือก TH และแสดงเมื่อเลือก EN/CN)
    const helperBanner = document.getElementById('lang-helper-banner');
    if (lang === 'th') {
        helperBanner.classList.add('hidden');
    } else {
        helperBanner.classList.remove('hidden');
        document.getElementById('lang-helper-text').querySelector('span').textContent = t.helperBanner;
    }

    renderCategories();
    renderMenu();
}

function renderCategories() {
    const container = document.getElementById('category-container');
    container.innerHTML = categories.map(cat => {
        const isActive = cat.id === currentCategory;
        const activeClasses = isActive 
            ? 'bg-brand-orange text-white shadow-md border-brand-orange' 
            : 'bg-white text-stone-700 hover:bg-orange-50 border-stone-200';
        
        // แสดงชื่อหมวดหมู่ภาษาที่เลือก พร้อมภาษาไทยกำกับในวงเล็บ
        const labelText = currentLang === 'th' ? cat.th : `${cat[currentLang]} (${cat.th})`;

        return `
            <button onclick="selectCategory('${cat.id}')" 
                class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${activeClasses}">
                <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
                <span>${labelText}</span>
            </button>
        `;
    }).join('');

    const activeCatObj = categories.find(c => c.id === currentCategory);
    document.getElementById('current-category-title').textContent = activeCatObj[currentLang];
    const subTh = document.getElementById('current-category-th');
    if (currentLang !== 'th') {
        subTh.textContent = `หมวดหมู่ภาษาไทย: ${activeCatObj.th}`;
        subTh.classList.remove('hidden');
    } else {
        subTh.classList.add('hidden');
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

// ฟังก์ชันสำรองรูปภาพกรณีรูปจากลิงก์ภายนอกโหลดไม่ได้ (แสดง SVG + Emoji สวยงาม)
function handleImageFallback(imgEl, emoji, titleTh) {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
            <rect width="600" height="400" fill="#ffedd5"/>
            <text x="50%" y="44%" dominant-baseline="middle" text-anchor="middle" font-size="84">${emoji || '🍽️'}</text>
            <text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle" font-family="Prompt, sans-serif" font-size="24" font-weight="bold" fill="#9a3412">${titleTh}</text>
        </svg>
    `;
    imgEl.onerror = null;
    imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('empty-state');
    const t = uiTranslations[currentLang];

    const filtered = menuItems.filter(item => {
        const matchCat = currentCategory === 'all' || item.category === currentCategory;
        const matchSearch = !searchQuery || 
            item.name.th.toLowerCase().includes(searchQuery) ||
            item.name.en.toLowerCase().includes(searchQuery) ||
            item.name.cn.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
    });

    document.getElementById('menu-count').textContent = `${filtered.length} ${t.itemsCount}`;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    grid.innerHTML = filtered.map(item => {
        const primaryName = item.name[currentLang];
        
        // ชื่อภาษาไทยกำกับด้วยสีส้มอิฐ (#d9532f) เสมอเมื่อลูกค้าเลือกภาษาอื่น (EN/CN)
        const thaiSubName = currentLang !== 'th' 
            ? `<p class="text-xs sm:text-sm font-bold text-[#d9532f] mt-1 flex items-center gap-1.5">
                 <span class="inline-block w-1.5 h-1.5 rounded-full bg-[#d9532f] shrink-0"></span>
                 <span>${item.name.th}</span>
               </p>` 
            : '';

        const popularBadge = item.popular 
            ? `<span class="absolute top-3 left-3 bg-brand-gold text-brand-dark text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                 ⭐ แนะนำ
               </span>` 
            : '';

        return `
            <article onclick="openCustomizeModal(${item.id})" class="menu-card cursor-pointer overflow-hidden flex flex-col justify-between">
                <div>
                    <div class="relative h-48 sm:h-52 bg-orange-50 overflow-hidden">
                        <img src="${item.image}" alt="${item.name.th}" loading="lazy"
                            onerror="handleImageFallback(this, '${item.emoji}', '${item.name.th}')"
                            class="menu-card-img w-full h-full object-cover">
                        ${popularBadge}
                        <div class="absolute bottom-2.5 right-2.5 bg-brand-dark/85 backdrop-blur-xs text-white px-3 py-1 rounded-xl font-bold text-sm shadow">
                            ฿${item.basePrice}
                        </div>
                    </div>

                    <div class="p-4 sm:p-5 pb-2">
                        <h4 class="font-bold text-base sm:text-lg text-brand-dark leading-snug">
                            ${primaryName}
                        </h4>
                        ${thaiSubName}
                        <p class="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                            ${item.desc[currentLang]}
                        </p>
                    </div>
                </div>

                <div class="p-4 sm:p-5 pt-3 flex items-center justify-between gap-2">
                    <span class="text-lg font-bold text-brand-orange">฿${item.basePrice}</span>
                    <button type="button" onclick="event.stopPropagation(); openCustomizeModal(${item.id})" 
                        class="bg-orange-50 hover:bg-brand-orange text-brand-orange hover:text-white border border-brand-orange/30 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-2xs active:scale-95">
                        <i data-lucide="eye" class="w-4 h-4"></i>
                        <span>${t.viewMenuBtn}</span>
                    </button>
                </div>
            </article>
        `;
    }).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();
}


// =========================================================================
// ส่วนที่ 4: ฟังก์ชันป๊อปอัปและการ์ดยื่นให้พนักงาน (Customize & Show-to-Staff)
// =========================================================================
function openCustomizeModal(dishId) {
    activeDish = menuItems.find(d => d.id === dishId);
    if (!activeDish) return;

    const t = uiTranslations[currentLang];
    selectedMeat = meatOptionsData[0];
    selectedSpice = spiceOptionsData[2];
    selectedAddons = [];

    const modalImg = document.getElementById('modal-dish-img');
    modalImg.src = activeDish.image;
    modalImg.onerror = () => handleImageFallback(modalImg, activeDish.emoji, activeDish.name.th);

    document.getElementById('modal-dish-title').textContent = activeDish.name[currentLang];
    
    const thSubtitle = document.getElementById('modal-dish-th');
    if (currentLang !== 'th') {
        thSubtitle.textContent = `ภาษาไทย: ${activeDish.name.th}`;
        thSubtitle.classList.remove('hidden');
    } else {
        thSubtitle.classList.add('hidden');
    }

    document.getElementById('modal-dish-desc').textContent = activeDish.desc[currentLang];
    document.getElementById('modal-note-input').value = '';
    document.getElementById('modal-note-input').placeholder = t.notePlaceholder;

    document.getElementById('label-meat').textContent = t.labelMeat;
    document.getElementById('badge-required').textContent = t.badgeRequired;
    document.getElementById('label-spice').textContent = t.labelSpice;
    document.getElementById('label-addon').textContent = t.labelAddon;
    document.getElementById('label-note').textContent = t.labelNote;
    document.getElementById('staff-card-badge').querySelector('span').textContent = t.staffCardBadge;
    document.getElementById('btn-fullscreen-text').textContent = t.fullscreenBtn;
    document.getElementById('est-price-label').textContent = t.estPriceLabel;
    document.getElementById('btn-modal-call-staff').textContent = t.modalCallStaffBtn;
    document.getElementById('btn-modal-close').textContent = t.modalCloseBtn;

    document.getElementById('meat-selection-group').style.display = activeDish.hasMeat ? 'block' : 'none';
    document.getElementById('spice-selection-group').style.display = activeDish.hasSpice ? 'block' : 'none';
    document.getElementById('addon-selection-group').style.display = activeDish.hasAddon ? 'block' : 'none';

    renderModalOptions();
    updateStaffPreviewCard();

    const modal = document.getElementById('customize-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCustomizeModal() {
    const modal = document.getElementById('customize-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function renderModalOptions() {
    // 1. ตัวเลือกเนื้อสัตว์ (แสดงภาษาที่เลือก พร้อมภาษาไทยกำกับ)
    const meatContainer = document.getElementById('meat-options');
    meatContainer.innerHTML = meatOptionsData.map(m => {
        const isSelected = selectedMeat.id === m.id;
        const priceTag = m.priceAdd > 0 ? `+฿${m.priceAdd}` : 'ฟรี';
        const label = currentLang === 'th' ? m.th : `${m[currentLang]} (${m.th})`;
        return `
            <button type="button" onclick="selectMeat('${m.id}')" 
                class="p-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-1 ${isSelected ? 'option-btn-selected' : 'border-stone-200 hover:bg-stone-50'}">
                <span class="text-xs sm:text-sm font-medium text-brand-dark leading-snug">${label}</span>
                <span class="text-xs font-bold shrink-0 ${m.priceAdd > 0 ? 'text-brand-orange' : 'text-stone-400'}">${priceTag}</span>
            </button>
        `;
    }).join('');

    // 2. ตัวเลือกระดับความเผ็ด
    const spiceContainer = document.getElementById('spice-options');
    spiceContainer.innerHTML = spiceOptionsData.map(s => {
        const isSelected = selectedSpice.id === s.id;
        const label = currentLang === 'th' ? s.th : `${s[currentLang]}`;
        const subTh = currentLang !== 'th' ? `<span class="block text-[10px] text-[#d9532f] font-medium mt-0.5">${s.th}</span>` : '';
        return `
            <button type="button" onclick="selectSpice('${s.id}')" 
                class="p-2 rounded-xl border text-center transition-all ${isSelected ? 'option-btn-selected font-bold text-brand-orange' : 'border-stone-200 text-stone-700 hover:bg-stone-50'}">
                <span class="text-xs block">${label}</span>
                ${subTh}
            </button>
        `;
    }).join('');

    // 3. ตัวเลือกท็อปปิ้ง
    const addonContainer = document.getElementById('addon-options');
    addonContainer.innerHTML = addonOptionsData.map(a => {
        const isChecked = selectedAddons.some(item => item.id === a.id);
        const label = currentLang === 'th' ? a.th : `${a[currentLang]} (${a.th})`;
        return `
            <label onclick="toggleAddon('${a.id}')" 
                class="flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${isChecked ? 'option-btn-selected' : 'border-stone-200 hover:bg-stone-50'}">
                <div class="flex items-center gap-2.5">
                    <div class="w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${isChecked ? 'bg-brand-orange border-brand-orange text-white' : 'border-stone-300 bg-white'}">
                        ${isChecked ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}
                    </div>
                    <span class="text-xs sm:text-sm font-medium text-brand-dark">${label}</span>
                </div>
                <span class="text-xs sm:text-sm font-bold text-brand-orange shrink-0">+฿${a.priceAdd}</span>
            </label>
        `;
    }).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function selectMeat(id) {
    selectedMeat = meatOptionsData.find(m => m.id === id);
    renderModalOptions();
    updateStaffPreviewCard();
}

function selectSpice(id) {
    selectedSpice = spiceOptionsData.find(s => s.id === id);
    renderModalOptions();
    updateStaffPreviewCard();
}

function toggleAddon(id) {
    const exists = selectedAddons.find(a => a.id === id);
    if (exists) {
        selectedAddons = selectedAddons.filter(a => a.id !== id);
    } else {
        const found = addonOptionsData.find(a => a.id === id);
        if (found) selectedAddons.push(found);
    }
    renderModalOptions();
    updateStaffPreviewCard();
}

function calculateUnitPrice() {
    if (!activeDish) return 0;
    let price = activeDish.basePrice;
    if (activeDish.hasMeat && selectedMeat) price += selectedMeat.priceAdd;
    if (activeDish.hasAddon && selectedAddons.length > 0) {
        price += selectedAddons.reduce((sum, a) => sum + a.priceAdd, 0);
    }
    return price;
}

// สร้างประโยคภาษาไทยตัวใหญ่ชัดเจนสำหรับยื่นให้พนักงานดู
function buildThaiOrderSentence() {
    if (!activeDish) return "";
    let text = activeDish.name.th;

    if (activeDish.hasMeat && selectedMeat) {
        text += ` • ${selectedMeat.th}`;
    }
    if (activeDish.hasSpice && selectedSpice) {
        text += ` • ${selectedSpice.th}`;
    }
    if (activeDish.hasAddon && selectedAddons.length > 0) {
        const addonText = selectedAddons.map(a => a.th).join(' + ');
        text += ` + ${addonText}`;
    }
    return text;
}

function updateStaffPreviewCard() {
    const total = calculateUnitPrice();
    document.getElementById('modal-total-price').textContent = `฿${total}`;
    document.getElementById('live-thai-summary').textContent = buildThaiOrderSentence();

    const note = document.getElementById('modal-note-input').value.trim();
    const noteEl = document.getElementById('live-thai-note');
    if (note) {
        noteEl.textContent = `⚠️ หมายเหตุ: ${note}`;
        noteEl.classList.remove('hidden');
    } else {
        noteEl.classList.add('hidden');
    }
}

// ขยายการ์ดเต็มจอให้พนักงานอ่านระยะไกลได้ชัดเจน
function openFullscreenStaffCard() {
    const t = uiTranslations[currentLang];
    document.getElementById('fullscreen-thai-text').textContent = buildThaiOrderSentence();
    document.getElementById('fullscreen-thai-price').textContent = `฿${calculateUnitPrice()}`;
    document.getElementById('btn-fs-call-staff').textContent = t.fsCallStaffBtn;
    document.getElementById('btn-fs-close').textContent = t.fsCloseBtn;

    const note = document.getElementById('modal-note-input').value.trim();
    const fsNoteEl = document.getElementById('fullscreen-thai-note');
    if (note) {
        fsNoteEl.textContent = `⚠️ หมายเหตุ: ${note}`;
        fsNoteEl.classList.remove('hidden');
    } else {
        fsNoteEl.classList.add('hidden');
    }

    const modal = document.getElementById('fullscreen-staff-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeFullscreenStaffCard() {
    const modal = document.getElementById('fullscreen-staff-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// หน้าต่างเรียกพนักงาน (Call Staff Notification)
function openCallStaffModal(includeCurrentDish = false) {
    const t = uiTranslations[currentLang];
    document.getElementById('call-staff-title').textContent = t.callStaffTitle;
    document.getElementById('call-staff-sub').textContent = t.callStaffSub;
    document.getElementById('btn-close-call-staff').textContent = t.closeCallStaffBtn;

    const dishBox = document.getElementById('call-staff-dish-box');
    const dishText = document.getElementById('call-staff-dish-text');

    if (includeCurrentDish && activeDish) {
        const note = document.getElementById('modal-note-input').value.trim();
        const fullSentence = buildThaiOrderSentence() + (note ? ` (หมายเหตุ: ${note})` : '');
        dishText.textContent = fullSentence;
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

// เริ่มต้นทำงานเมื่อโหลดหน้าเว็บเสร็จสมบูรณ์
window.onload = function() {
    setLanguage('th');
    if (typeof lucide !== 'undefined') lucide.createIcons();
};