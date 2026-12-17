// =========================================================================
// ข้อมูลหมวดหมู่และรายการเมนูจากไฟล์ menu2026.xlsx (300 รายการ / 31 หมวด)
// รองรับ 3 ภาษา: ไทย (TH), อังกฤษ (EN), จีนตัวย่อ (CN) พร้อมภาษาไทยกำกับ
// =========================================================================

const categoriesData = [
  {
    "id": "all",
    "icon": "layout-grid",
    "th": "ทั้งหมด",
    "en": "All Menu",
    "cn": "全部菜品"
  },
  {
    "id": "cat-1",
    "icon": "flame",
    "th": "เมนูผัดเครื่องแกงใต้",
    "en": "Southern Curry Paste Stir-Fry",
    "cn": "泰南咖喱酱炒菜"
  },
  {
    "id": "cat-2",
    "icon": "flame",
    "th": "เมนูพะแนง",
    "en": "Panang Curry Stir-Fry",
    "cn": "帕南咖喱炒菜"
  },
  {
    "id": "cat-3",
    "icon": "flame",
    "th": "เมนูเขียวหวานแห้ง",
    "en": "Dry Green Curry Stir-Fry",
    "cn": "干炒绿咖喱"
  },
  {
    "id": "cat-4",
    "icon": "flame",
    "th": "เมนูคั่วกลิ้ง",
    "en": "Southern Dry Curry (Khua Kling)",
    "cn": "泰南干炒辣肉"
  },
  {
    "id": "cat-5",
    "icon": "flame",
    "th": "เมนูผัดกะเพรา",
    "en": "Holy Basil Stir-Fry (Pad Kra Pao)",
    "cn": "泰式打抛叶炒菜"
  },
  {
    "id": "cat-6",
    "icon": "leaf",
    "th": "เมนูผัดผัก",
    "en": "Stir-Fried Vegetables",
    "cn": "时令炒青菜"
  },
  {
    "id": "cat-7",
    "icon": "soup",
    "th": "เมนูซุป",
    "en": "Soups & Tom Yum",
    "cn": "汤类 / 冬阴功"
  },
  {
    "id": "cat-8",
    "icon": "flame",
    "th": "เมนูคั่วพริกแห้ง",
    "en": "Dry Chili Stir-Fry",
    "cn": "干辣椒爆炒"
  },
  {
    "id": "cat-9",
    "icon": "sparkles",
    "th": "เมนูทอดกระเทียม",
    "en": "Garlic & Pepper Stir-Fry",
    "cn": "蒜香胡椒炒菜"
  },
  {
    "id": "cat-10",
    "icon": "utensils",
    "th": "เมนูผัดเม็ดมะม่วง",
    "en": "Cashew Nut Stir-Fry",
    "cn": "腰果炒菜"
  },
  {
    "id": "cat-11",
    "icon": "flame",
    "th": "เมนูผัดผงกะหรี่",
    "en": "Yellow Curry Powder Stir-Fry",
    "cn": "咖喱粉炒菜"
  },
  {
    "id": "cat-12",
    "icon": "utensils",
    "th": "เมนูข้าวผัด",
    "en": "Thai Fried Rice",
    "cn": "泰式炒饭"
  },
  {
    "id": "cat-13",
    "icon": "utensils",
    "th": "เมนูผัดหมี่ฮ่องกง",
    "en": "Hong Kong Fried Noodles",
    "cn": "港式炒面"
  },
  {
    "id": "cat-14",
    "icon": "utensils",
    "th": "เมนูวุ้นเส้น",
    "en": "Glass Noodle Stir-Fry",
    "cn": "炒粉丝系列"
  },
  {
    "id": "cat-15",
    "icon": "soup",
    "th": "เมนูสุกี้",
    "en": "Thai Sukiyaki (Dry / Soup)",
    "cn": "泰式寿喜烧 (干炒/汤)"
  },
  {
    "id": "cat-16",
    "icon": "utensils",
    "th": "เมนูผัดไท",
    "en": "Pad Thai",
    "cn": "泰式炒河粉"
  },
  {
    "id": "cat-17",
    "icon": "flame",
    "th": "เมนูผัดหมาล่า",
    "en": "Mala Spicy Stir-Fry",
    "cn": "麻辣爆炒系列"
  },
  {
    "id": "cat-18",
    "icon": "flame",
    "th": "เมนูผัดฉ่า",
    "en": "Spicy Herb Stir-Fry (Pad Cha)",
    "cn": "泰式香草辣炒"
  },
  {
    "id": "cat-19",
    "icon": "flame",
    "th": "เมนูผัดกะปิ",
    "en": "Shrimp Paste Stir-Fry",
    "cn": "虾酱爆炒系列"
  },
  {
    "id": "cat-20",
    "icon": "sparkles",
    "th": "เมนูคั่วพริกเกลือ",
    "en": "Chili & Salt Stir-Fry",
    "cn": "椒盐爆炒系列"
  },
  {
    "id": "cat-21",
    "icon": "flame",
    "th": "เมนูผัดพริกเผา",
    "en": "Roasted Chili Paste Stir-Fry",
    "cn": "辣椒酱爆炒系列"
  },
  {
    "id": "cat-22",
    "icon": "flame",
    "th": "เมนูผัดต้มยำแห้ง",
    "en": "Dry Tom Yum Stir-Fry",
    "cn": "干炒冬阴功味"
  },
  {
    "id": "cat-23",
    "icon": "utensils",
    "th": "เมนูผัดน้ำมันหอย",
    "en": "Oyster Sauce Stir-Fry",
    "cn": "蚝油爆炒系列"
  },
  {
    "id": "cat-24",
    "icon": "sparkles",
    "th": "เมนูทอด",
    "en": "Deep-Fried Dishes",
    "cn": "香炸美食"
  },
  {
    "id": "cat-25",
    "icon": "utensils",
    "th": "เมนูราดหน้า",
    "en": "Noodles in Gravy (Rad Na)",
    "cn": "泰式勾芡烩粉"
  },
  {
    "id": "cat-26",
    "icon": "utensils",
    "th": "เมนูผัดมาม่า",
    "en": "Stir-Fried Instant Noodles",
    "cn": "炒方便面系列"
  },
  {
    "id": "cat-27",
    "icon": "sparkles",
    "th": "เมนูไข่",
    "en": "Thai Omelette (Kai Jeow)",
    "cn": "泰式煎蛋"
  },
  {
    "id": "cat-28",
    "icon": "sparkles",
    "th": "ไข่ข้น",
    "en": "Creamy Soft Omelette (Kai Khon)",
    "cn": "泰式滑嫩蛋"
  },
  {
    "id": "cat-29",
    "icon": "sparkles",
    "th": "เมนูไข่ เพิ่มเติม",
    "en": "Special Egg Dishes",
    "cn": "特色鸡蛋料理"
  },
  {
    "id": "cat-30",
    "icon": "utensils",
    "th": "เมนูผัดซีอิ๊ว",
    "en": "Soy Sauce Stir-Fried Noodles",
    "cn": "酱油炒粉系列"
  },
  {
    "id": "cat-31",
    "icon": "cup-soda",
    "th": "Topping",
    "en": "Toppings & Drinks",
    "cn": "加料 / 主食 / 饮品"
  }
];

const menuItems = [
  {
    "id": 1,
    "seq": 1,
    "category": "cat-1",
    "categoryTh": "เมนูผัดเครื่องแกงใต้",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-1-1",
        "th": "เครื่องแกงไก่",
        "en": "เครื่องแกงไก่",
        "cn": "เครื่องแกงไก่",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-1-2",
        "th": "เครื่องแกงหมูชิ้น / หมูสับ",
        "en": "เครื่องแกงหมูชิ้น / หมูสับ",
        "cn": "เครื่องแกงหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-1-3",
        "th": "เครื่องแกงหมูยอ",
        "en": "เครื่องแกงหมูยอ",
        "cn": "เครื่องแกงหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-1-4",
        "th": "เครื่องแกงลูกชิ้นหมู",
        "en": "เครื่องแกงลูกชิ้นหมู",
        "cn": "เครื่องแกงลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-1-5",
        "th": "เครื่องแกงไส้กรอก",
        "en": "เครื่องแกงไส้กรอก",
        "cn": "เครื่องแกงไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-1-6",
        "th": "เครื่องแกงเนื้อ",
        "en": "เครื่องแกงเนื้อ",
        "cn": "เครื่องแกงเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-1-7",
        "th": "เครื่องแกงหมูกรอบ / สามชั้น",
        "en": "เครื่องแกงหมูกรอบ / สามชั้น",
        "cn": "เครื่องแกงหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-1-8",
        "th": "เครื่องแแกงกุ้ง",
        "en": "เครื่องแแกงกุ้ง",
        "cn": "เครื่องแแกงกุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-1-9",
        "th": "เครื่องแกงปลาหมึก",
        "en": "เครื่องแกงปลาหมึก",
        "cn": "เครื่องแกงปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-1-10",
        "th": "เครื่องแกงทะเล",
        "en": "เครื่องแกงทะเล",
        "cn": "เครื่องแกงทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/southern-paste.jpg",
    "name": {
      "th": "ผัดเครื่องแกงใต้",
      "en": "Southern Curry Paste Stir-Fry",
      "cn": "泰南咖喱酱炒菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 2,
    "seq": 11,
    "category": "cat-2",
    "categoryTh": "เมนูพะแนง",
    "basePrice": 60,
    "popular": true,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-2-1",
        "th": "พะแนงไก่",
        "en": "พะแนงไก่",
        "cn": "พะแนงไก่",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-2-2",
        "th": "พะแนงหมูชิ้น / หมูสับ",
        "en": "พะแนงหมูชิ้น / หมูสับ",
        "cn": "พะแนงหมูชิ้น / หมูสับ",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-2-3",
        "th": "พะแนงหมูยอ",
        "en": "พะแนงหมูยอ",
        "cn": "พะแนงหมูยอ",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-2-4",
        "th": "พะแนงลูกชิ้นหมู",
        "en": "พะแนงลูกชิ้นหมู",
        "cn": "พะแนงลูกชิ้นหมู",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-2-5",
        "th": "พะแนงไส้กรอก",
        "en": "พะแนงไส้กรอก",
        "cn": "พะแนงไส้กรอก",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-2-6",
        "th": "พะแนงเนื้อ",
        "en": "พะแนงเนื้อ",
        "cn": "พะแนงเนื้อ",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-2-7",
        "th": "พะแนงหมูกรอบ / สามชั้น",
        "en": "พะแนงหมูกรอบ / สามชั้น",
        "cn": "พะแนงหมูกรอบ / สามชั้น",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-2-8",
        "th": "พะแนงกุ้ง",
        "en": "พะแนงกุ้ง",
        "cn": "พะแนงกุ้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-2-9",
        "th": "พะแนงปลาหมึก",
        "en": "พะแนงปลาหมึก",
        "cn": "พะแนงปลาหมึก",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-2-10",
        "th": "พะแนงทะเล",
        "en": "พะแนงทะเล",
        "cn": "พะแนงทะเล",
        "ricePrice": 90,
        "dishPrice": 170,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/พะแนง.png",
    "name": {
      "th": "ผัดพะแนง",
      "en": "Panang Curry Stir-Fry",
      "cn": "帕南咖喱炒菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 3,
    "seq": 21,
    "category": "cat-3",
    "categoryTh": "เมนูเขียวหวานแห้ง",
    "basePrice": 60,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-3-1",
        "th": "เขียวหวานแห้งไก่",
        "en": "เขียวหวานแห้งไก่",
        "cn": "เขียวหวานแห้งไก่",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-3-2",
        "th": "เขียวหวานแห้งหมูชิ้น / หมูสับ",
        "en": "เขียวหวานแห้งหมูชิ้น / หมูสับ",
        "cn": "เขียวหวานแห้งหมูชิ้น / หมูสับ",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-3-3",
        "th": "เขียวหวานแห้งหมูยอ",
        "en": "เขียวหวานแห้งหมูยอ",
        "cn": "เขียวหวานแห้งหมูยอ",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-3-4",
        "th": "เขียวหวานแห้งลูกชิ้นหมู",
        "en": "เขียวหวานแห้งลูกชิ้นหมู",
        "cn": "เขียวหวานแห้งลูกชิ้นหมู",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-3-5",
        "th": "เขียวหวานแห้งไส้กรอก",
        "en": "เขียวหวานแห้งไส้กรอก",
        "cn": "เขียวหวานแห้งไส้กรอก",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-3-6",
        "th": "เขียวหวานแห้งเนื้อ",
        "en": "เขียวหวานแห้งเนื้อ",
        "cn": "เขียวหวานแห้งเนื้อ",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-3-7",
        "th": "เขียวหวานแห้งหมูกรอบ / สามชั้น",
        "en": "เขียวหวานแห้งหมูกรอบ / สามชั้น",
        "cn": "เขียวหวานแห้งหมูกรอบ / สามชั้น",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-3-8",
        "th": "เขียวหวานแห้งกุ้ง",
        "en": "เขียวหวานแห้งกุ้ง",
        "cn": "เขียวหวานแห้งกุ้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-3-9",
        "th": "เขียวหวานแห้งปลาหมึก",
        "en": "เขียวหวานแห้งปลาหมึก",
        "cn": "เขียวหวานแห้งปลาหมึก",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-3-10",
        "th": "เขียวหวานแห้งทะเล",
        "en": "เขียวหวานแห้งทะเล",
        "cn": "เขียวหวานแห้งทะเล",
        "ricePrice": 90,
        "dishPrice": 170,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/green-curry.JPG",
    "name": {
      "th": "เขียวหวานแห้ง",
      "en": "Dry Green Curry Stir-Fry",
      "cn": "干炒绿咖喱"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 4,
    "seq": 31,
    "category": "cat-4",
    "categoryTh": "เมนูคั่วกลิ้ง",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-4-1",
        "th": "คั่วกลิ้งไก่",
        "en": "คั่วกลิ้งไก่",
        "cn": "คั่วกลิ้งไก่",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-4-2",
        "th": "คั่วกลิ้งหมูชิ้น / หมูสับ",
        "en": "คั่วกลิ้งหมูชิ้น / หมูสับ",
        "cn": "คั่วกลิ้งหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-4-3",
        "th": "คั่วกลิ้งหมูยอ",
        "en": "คั่วกลิ้งหมูยอ",
        "cn": "คั่วกลิ้งหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-4-4",
        "th": "คั่วกลิ้งลูกชิ้นหมู",
        "en": "คั่วกลิ้งลูกชิ้นหมู",
        "cn": "คั่วกลิ้งลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-4-5",
        "th": "คั่วกลิ้งไส้กรอก",
        "en": "คั่วกลิ้งไส้กรอก",
        "cn": "คั่วกลิ้งไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-4-6",
        "th": "คั่วกลิ้งเนื้อ",
        "en": "คั่วกลิ้งเนื้อ",
        "cn": "คั่วกลิ้งเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-4-7",
        "th": "คั่วกลิ้งหมูกรอบ / สามชั้น",
        "en": "คั่วกลิ้งหมูกรอบ / สามชั้น",
        "cn": "คั่วกลิ้งหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-4-8",
        "th": "คั่วกลิ้งกุ้ง",
        "en": "คั่วกลิ้งกุ้ง",
        "cn": "คั่วกลิ้งกุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-4-9",
        "th": "คั่วกลิ้งปลาหมึก",
        "en": "คั่วกลิ้งปลาหมึก",
        "cn": "คั่วกลิ้งปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-4-10",
        "th": "คั่วกลิ้งทะเล",
        "en": "คั่วกลิ้งทะเล",
        "cn": "คั่วกลิ้งทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/khua-kling.JPG",
    "name": {
      "th": "คั่วกลิ้ง",
      "en": "Southern Dry Curry (Khua Kling)",
      "cn": "泰南干炒辣肉"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 5,
    "seq": 41,
    "category": "cat-5",
    "categoryTh": "เมนูผัดกะเพรา",
    "basePrice": 50,
    "popular": true,
    "emoji": "🌿",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-5-1",
        "th": "ผัดกะเพราไก่",
        "en": "ผัดกะเพราไก่",
        "cn": "ผัดกะเพราไก่",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-5-2",
        "th": "ผัดกะเพราหมูชิ้น / หมูสับ",
        "en": "ผัดกะเพราหมูชิ้น / หมูสับ",
        "cn": "ผัดกะเพราหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-5-3",
        "th": "ผัดกะเพราหมูยอ",
        "en": "ผัดกะเพราหมูยอ",
        "cn": "ผัดกะเพราหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-5-4",
        "th": "ผัดกะเพราลูกชิ้นหมู",
        "en": "ผัดกะเพราลูกชิ้นหมู",
        "cn": "ผัดกะเพราลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-5-5",
        "th": "ผัดกะเพราไส้กรอก",
        "en": "ผัดกะเพราไส้กรอก",
        "cn": "ผัดกะเพราไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-5-6",
        "th": "ผัดกะเพราเนื้อ",
        "en": "ผัดกะเพราเนื้อ",
        "cn": "ผัดกะเพราเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-5-7",
        "th": "ผัดกะเพราหมูกรอบ / สามชั้น",
        "en": "ผัดกะเพราหมูกรอบ / สามชั้น",
        "cn": "ผัดกะเพราหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-5-8",
        "th": "ผัดกะเพรากุ้ง",
        "en": "ผัดกะเพรากุ้ง",
        "cn": "ผัดกะเพรากุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-5-9",
        "th": "ผัดกะเพราปลาหมึก",
        "en": "ผัดกะเพราปลาหมึก",
        "cn": "ผัดกะเพราปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-5-10",
        "th": "ผัดกะเพราทะเล",
        "en": "ผัดกะเพราทะเล",
        "cn": "ผัดกะเพราทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/padkrapao.jpg",
    "name": {
      "th": "ผัดกะเพรา",
      "en": "Holy Basil Stir-Fry (Pad Kra Pao)",
      "cn": "泰式打抛叶炒菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 6,
    "seq": 51,
    "category": "cat-6",
    "categoryTh": "เมนูผัดผัก",
    "basePrice": 40,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-6-1",
        "th": "ผัดผัก ( ไม่ใส่เนื้อสัตว์)",
        "en": "ผัดผัก ( ไม่ใส่เนื้อสัตว์)",
        "cn": "ผัดผัก ( ไม่ใส่เนื้อสัตว์)",
        "ricePrice": 40,
        "dishPrice": 60,
        "singlePrice": null
      },
      {
        "id": "v-6-2",
        "th": "ผัดผักไก่",
        "en": "ผัดผักไก่",
        "cn": "ผัดผักไก่",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-6-3",
        "th": "ผัดผักหมูชิ้น / หมูสับ",
        "en": "ผัดผักหมูชิ้น / หมูสับ",
        "cn": "ผัดผักหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-6-4",
        "th": "ผัดผักหมูยอ",
        "en": "ผัดผักหมูยอ",
        "cn": "ผัดผักหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-6-5",
        "th": "ผัดผักลูกชิ้นหมู",
        "en": "ผัดผักลูกชิ้นหมู",
        "cn": "ผัดผักลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-6-6",
        "th": "ผัดผักไส้กรอก",
        "en": "ผัดผักไส้กรอก",
        "cn": "ผัดผักไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-6-7",
        "th": "ผัดผักเนื้อ",
        "en": "ผัดผักเนื้อ",
        "cn": "ผัดผักเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-6-8",
        "th": "ผัดผักหมูกรอบ / สามชั้น",
        "en": "ผัดผักหมูกรอบ / สามชั้น",
        "cn": "ผัดผักหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-6-9",
        "th": "ผัดผักกุ้ง",
        "en": "ผัดผักกุ้ง",
        "cn": "ผัดผักกุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-6-10",
        "th": "ผัดผักปลาหมึก",
        "en": "ผัดผักปลาหมึก",
        "cn": "ผัดผักปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-6-11",
        "th": "ผัดผักทะเล",
        "en": "ผัดผักทะเล",
        "cn": "ผัดผักทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "เลือกผัก ; ผักกาดขาว / คะน้า / ผักบุ้ง",
    "image": "images/ผัดผัก.png",
    "name": {
      "th": "ผัดผัก",
      "en": "Stir-Fried Vegetables",
      "cn": "时令炒青菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้ • เลือกผัก ; ผักกาดขาว / คะน้า / ผักบุ้ง",
      "en": "Choose protein & serving style (On Rice / Side Dish) • เลือกผัก ; ผักกาดขาว / คะน้า / ผักบุ้ง",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜） • เลือกผัก ; ผักกาดขาว / คะน้า / ผักบุ้ง"
    }
  },
  {
    "id": 7,
    "seq": 62,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 80,
    "popular": true,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 80
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/clear-soup.JPG",
    "name": {
      "th": "แกงจืดเต้าหู้หมูสับ",
      "en": "Minced Pork & Tofu Clear Soup",
      "cn": "肉末豆腐清汤"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 8,
    "seq": 63,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 100,
    "popular": true,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 100
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/tomyakai.jpg",
    "name": {
      "th": "ต้มยำไก่",
      "en": "Chicken Tom Yum Soup",
      "cn": "冬阴功鸡汤"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 9,
    "seq": 64,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 100,
    "popular": false,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 100
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/tomyakai.jpg",
    "name": {
      "th": "ต้มยำเต้าหู้หมูสับ (น้ำใส / น้ำข้น)",
      "en": "Minced Pork & Tofu Tom Yum (Clear/Creamy)",
      "cn": "肉末豆腐冬阴功汤 (清汤/浓汤)"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 10,
    "seq": 65,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 120,
    "popular": false,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 120
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/tomkha.JPG",
    "name": {
      "th": "ต้มข่าไก่",
      "en": "Chicken Galangal Coconut Soup (Tom Kha)",
      "cn": "泰式椰奶南姜鸡汤"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 11,
    "seq": 66,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 140,
    "popular": false,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 140
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/tomyakai.jpg",
    "name": {
      "th": "ต้มยำกุ้ง (น้ำใส / น้ำข้น)",
      "en": "Shrimp Tom Yum Soup (Clear/Creamy)",
      "cn": "冬阴功虾汤 (清汤/浓汤)"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 12,
    "seq": 67,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 160,
    "popular": false,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 160
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/tomyakai.jpg",
    "name": {
      "th": "ต้มยำทะเล (น้ำใส / น้ำข้น)",
      "en": "Seafood Tom Yum Soup (Clear/Creamy)",
      "cn": "冬阴功海鲜汤 (清汤/浓汤)"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 13,
    "seq": 68,
    "category": "cat-7",
    "categoryTh": "เมนูซุป",
    "basePrice": 120,
    "popular": false,
    "emoji": "🍲",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 120
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/แกงป่า.jpeg",
    "name": {
      "th": "แกงป่า หมู / ไก่",
      "en": "Spicy Jungle Curry (Pork / Chicken)",
      "cn": "泰式森林辣汤 (猪肉 / 鸡肉)"
    },
    "desc": {
      "th": "เมนูซุป",
      "en": "Soups & Tom Yum",
      "cn": "汤类 / 冬阴功"
    }
  },
  {
    "id": 14,
    "seq": 69,
    "category": "cat-8",
    "categoryTh": "เมนูคั่วพริกแห้ง",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-14-1",
        "th": "ไก่คั่วพริกแห้ง",
        "en": "ไก่คั่วพริกแห้ง",
        "cn": "ไก่คั่วพริกแห้ง",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-14-2",
        "th": "หมูชิ้น / หมูสับคั่วพริกแห้ง",
        "en": "หมูชิ้น / หมูสับคั่วพริกแห้ง",
        "cn": "หมูชิ้น / หมูสับคั่วพริกแห้ง",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-14-3",
        "th": "หมูยอคั่วพริกแห้ง",
        "en": "หมูยอคั่วพริกแห้ง",
        "cn": "หมูยอคั่วพริกแห้ง",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-14-4",
        "th": "ลูกชิ้นหมูคั่วพริกแห้ง",
        "en": "ลูกชิ้นหมูคั่วพริกแห้ง",
        "cn": "ลูกชิ้นหมูคั่วพริกแห้ง",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-14-5",
        "th": "ไส้กรอกคั่วพริกแห้ง",
        "en": "ไส้กรอกคั่วพริกแห้ง",
        "cn": "ไส้กรอกคั่วพริกแห้ง",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-14-6",
        "th": "เนื้อคั่วพริกแห้ง",
        "en": "เนื้อคั่วพริกแห้ง",
        "cn": "เนื้อคั่วพริกแห้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-14-7",
        "th": "หมูกรอบ / สามชั้น คั่วพริกแห้ง",
        "en": "หมูกรอบ / สามชั้น คั่วพริกแห้ง",
        "cn": "หมูกรอบ / สามชั้น คั่วพริกแห้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-14-8",
        "th": "กุ้งคั่วพริกแห้ง",
        "en": "กุ้งคั่วพริกแห้ง",
        "cn": "กุ้งคั่วพริกแห้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-14-9",
        "th": "ปลาหมึกคั่วพริกแห้ง",
        "en": "ปลาหมึกคั่วพริกแห้ง",
        "cn": "ปลาหมึกคั่วพริกแห้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-14-10",
        "th": "ทะเลคั่วพริกแห้ง",
        "en": "ทะเลคั่วพริกแห้ง",
        "cn": "ทะเลคั่วพริกแห้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/คั่วพริกแห้ง.png",
    "name": {
      "th": "คั่วพริกแห้ง",
      "en": "Dry Chili Stir-Fry",
      "cn": "干辣椒爆炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 15,
    "seq": 79,
    "category": "cat-9",
    "categoryTh": "เมนูทอดกระเทียม",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-15-1",
        "th": "ไก่ทอดกระเทียม",
        "en": "ไก่ทอดกระเทียม",
        "cn": "ไก่ทอดกระเทียม",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-15-2",
        "th": "หมูชิ้น / หมูสับ ทอดกระเทียม",
        "en": "หมูชิ้น / หมูสับ ทอดกระเทียม",
        "cn": "หมูชิ้น / หมูสับ ทอดกระเทียม",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-15-3",
        "th": "หมูยอทอดกระเทียม",
        "en": "หมูยอทอดกระเทียม",
        "cn": "หมูยอทอดกระเทียม",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-15-4",
        "th": "ลูกชิ้นหมูทอดกระเทียม",
        "en": "ลูกชิ้นหมูทอดกระเทียม",
        "cn": "ลูกชิ้นหมูทอดกระเทียม",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-15-5",
        "th": "ไส้กรอกทอดกระเทียม",
        "en": "ไส้กรอกทอดกระเทียม",
        "cn": "ไส้กรอกทอดกระเทียม",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-15-6",
        "th": "เนื้อทอดกระเทียม",
        "en": "เนื้อทอดกระเทียม",
        "cn": "เนื้อทอดกระเทียม",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-15-7",
        "th": "หมูกรอบ / สามชั้น ทอดกระเทียม",
        "en": "หมูกรอบ / สามชั้น ทอดกระเทียม",
        "cn": "หมูกรอบ / สามชั้น ทอดกระเทียม",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-15-8",
        "th": "กุ้งทอดกระเทียม",
        "en": "กุ้งทอดกระเทียม",
        "cn": "กุ้งทอดกระเทียม",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-15-9",
        "th": "ปลาหมึกทอดกระเทียม",
        "en": "ปลาหมึกทอดกระเทียม",
        "cn": "ปลาหมึกทอดกระเทียม",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-15-10",
        "th": "ทะเลทอดกระเทียม",
        "en": "ทะเลทอดกระเทียม",
        "cn": "ทะเลทอดกระเทียม",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/garil.png",
    "name": {
      "th": "ทอดกระเทียม",
      "en": "Garlic & Pepper Stir-Fry",
      "cn": "蒜香胡椒炒菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 16,
    "seq": 89,
    "category": "cat-10",
    "categoryTh": "เมนูผัดเม็ดมะม่วง",
    "basePrice": 70,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-16-1",
        "th": "ไก่ผัดเม็ดมะม่วง",
        "en": "ไก่ผัดเม็ดมะม่วง",
        "cn": "ไก่ผัดเม็ดมะม่วง",
        "ricePrice": 70,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-16-2",
        "th": "หมูชิ้น / หมูสับ ผัดเม็ดมะม่วง",
        "en": "หมูชิ้น / หมูสับ ผัดเม็ดมะม่วง",
        "cn": "หมูชิ้น / หมูสับ ผัดเม็ดมะม่วง",
        "ricePrice": 70,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-16-3",
        "th": "หมูยอผัดเม็ดมะม่วง",
        "en": "หมูยอผัดเม็ดมะม่วง",
        "cn": "หมูยอผัดเม็ดมะม่วง",
        "ricePrice": 70,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-16-4",
        "th": "ลูกชิ้นหมูผัดเม็ดมะม่วง",
        "en": "ลูกชิ้นหมูผัดเม็ดมะม่วง",
        "cn": "ลูกชิ้นหมูผัดเม็ดมะม่วง",
        "ricePrice": 70,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-16-5",
        "th": "ไส้กรอกผัดเม็ดมะม่วง",
        "en": "ไส้กรอกผัดเม็ดมะม่วง",
        "cn": "ไส้กรอกผัดเม็ดมะม่วง",
        "ricePrice": 70,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-16-6",
        "th": "เนื้อผัดเม็ดมะม่วง",
        "en": "เนื้อผัดเม็ดมะม่วง",
        "cn": "เนื้อผัดเม็ดมะม่วง",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-16-7",
        "th": "หมูกรอบ / สามชั้น ผัดเม็ดมะม่วง",
        "en": "หมูกรอบ / สามชั้น ผัดเม็ดมะม่วง",
        "cn": "หมูกรอบ / สามชั้น ผัดเม็ดมะม่วง",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-16-8",
        "th": "กุ้งผัดเม็ดมะม่วง",
        "en": "กุ้งผัดเม็ดมะม่วง",
        "cn": "กุ้งผัดเม็ดมะม่วง",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-16-9",
        "th": "ปลาหมึกผัดเม็ดมะม่วง",
        "en": "ปลาหมึกผัดเม็ดมะม่วง",
        "cn": "ปลาหมึกผัดเม็ดมะม่วง",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-16-10",
        "th": "ทะเลผัดเม็ดมะม่วง",
        "en": "ทะเลผัดเม็ดมะม่วง",
        "cn": "ทะเลผัดเม็ดมะม่วง",
        "ricePrice": 90,
        "dishPrice": 160,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/เม็ดมะม่วง.png",
    "name": {
      "th": "ผัดเม็ดมะม่วง",
      "en": "Cashew Nut Stir-Fry",
      "cn": "腰果炒菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 17,
    "seq": 99,
    "category": "cat-11",
    "categoryTh": "เมนูผัดผงกะหรี่",
    "basePrice": 60,
    "popular": true,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-17-1",
        "th": "ผัดผงกะหรี่ไก่",
        "en": "ผัดผงกะหรี่ไก่",
        "cn": "ผัดผงกะหรี่ไก่",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-17-2",
        "th": "ผัดผงกะหรี่หมูชิ้น / หมูสับ",
        "en": "ผัดผงกะหรี่หมูชิ้น / หมูสับ",
        "cn": "ผัดผงกะหรี่หมูชิ้น / หมูสับ",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-17-3",
        "th": "ผัดผงกะหรี่หมูยอ",
        "en": "ผัดผงกะหรี่หมูยอ",
        "cn": "ผัดผงกะหรี่หมูยอ",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-17-4",
        "th": "ผัดผงกะหรี่ลูกชิ้นหมู",
        "en": "ผัดผงกะหรี่ลูกชิ้นหมู",
        "cn": "ผัดผงกะหรี่ลูกชิ้นหมู",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-17-5",
        "th": "ผัดผงกะหรี่ไส้กรอก",
        "en": "ผัดผงกะหรี่ไส้กรอก",
        "cn": "ผัดผงกะหรี่ไส้กรอก",
        "ricePrice": 60,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-17-6",
        "th": "ผัดผงกะหรี่เนื้อ",
        "en": "ผัดผงกะหรี่เนื้อ",
        "cn": "ผัดผงกะหรี่เนื้อ",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-17-7",
        "th": "ผัดผงกะหรี่หมูกรอบ / สามชั้น",
        "en": "ผัดผงกะหรี่หมูกรอบ / สามชั้น",
        "cn": "ผัดผงกะหรี่หมูกรอบ / สามชั้น",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-17-8",
        "th": "ผัดผงกะหรี่กุ้ง",
        "en": "ผัดผงกะหรี่กุ้ง",
        "cn": "ผัดผงกะหรี่กุ้ง",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-17-9",
        "th": "ผัดผงกะหรี่ปลาหมึก",
        "en": "ผัดผงกะหรี่ปลาหมึก",
        "cn": "ผัดผงกะหรี่ปลาหมึก",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      },
      {
        "id": "v-17-10",
        "th": "ผัดผงกะหรี่ทะเล",
        "en": "ผัดผงกะหรี่ทะเล",
        "cn": "ผัดผงกะหรี่ทะเล",
        "ricePrice": 80,
        "dishPrice": 160,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/yellow-curry.jpg",
    "name": {
      "th": "ผัดผงกะหรี่",
      "en": "Yellow Curry Powder Stir-Fry",
      "cn": "咖喱粉炒菜"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 18,
    "seq": 109,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 40,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 40
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัดไข่.jpg",
    "name": {
      "th": "ข้าวผัดไข่",
      "en": "Egg Fried Rice",
      "cn": "鸡蛋炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 19,
    "seq": 110,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 50
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "image": "images/thai-train.JPG",
    "name": {
      "th": "ข้าวผัดรถไฟ",
      "en": "Thai Train-Style Fried Rice",
      "cn": "泰式火车炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 20,
    "seq": 111,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 50
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดไก่",
      "en": "Chicken Fried Rice",
      "cn": "鸡肉炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 21,
    "seq": 112,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 50
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดหมูชิ้น / หมูสับ",
      "en": "Sliced/Minced Pork Fried Rice",
      "cn": "猪肉炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 22,
    "seq": 113,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 50
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดหมูยอ",
      "en": "Moo Yor Sausage Fried Rice",
      "cn": "猪肉扎肉炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 23,
    "seq": 114,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 50
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/แหนม.jpg",
    "name": {
      "th": "ข้าวผัดแหนม",
      "en": "Fermented Pork Fried Rice",
      "cn": "酸肉炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 24,
    "seq": 115,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 50
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ไส้กรอก.png",
    "name": {
      "th": "ข้าวผัดไส้กรอก",
      "en": "Sausage Fried Rice",
      "cn": "香肠炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 25,
    "seq": 116,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 60,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 60
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/กุนเชียง.jpg",
    "name": {
      "th": "ข้าวผัดกุนเชียง",
      "en": "Chinese Sausage Fried Rice",
      "cn": "腊肠炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 26,
    "seq": 117,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 70,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 70
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดเนื้อ",
      "en": "Beef Fried Rice",
      "cn": "牛肉炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 27,
    "seq": 118,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 70,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 70
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดหมูกรอบ / สามชั้น",
      "en": "Crispy Pork Fried Rice",
      "cn": "脆皮五花肉炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 28,
    "seq": 119,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 70,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 70
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดกุ้ง",
      "en": "Shrimp Fried Rice",
      "cn": "虾仁炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 29,
    "seq": 120,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 70,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 70
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดปลาหมึก",
      "en": "Squid Fried Rice",
      "cn": "鱿鱼炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 30,
    "seq": 121,
    "category": "cat-12",
    "categoryTh": "เมนูข้าวผัด",
    "basePrice": 80,
    "popular": false,
    "emoji": "🍚",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 80
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "ผัดต้มยำ +10.- พริกเผา +10.-",
    "image": "images/ข้าวผัด.jpg",
    "name": {
      "th": "ข้าวผัดทะเล",
      "en": "Seafood Fried Rice",
      "cn": "海鲜炒饭"
    },
    "desc": {
      "th": "เมนูข้าวผัด • ผัดต้มยำ +10.- พริกเผา +10.-",
      "en": "Thai Fried Rice • ผัดต้มยำ +10.- พริกเผา +10.-",
      "cn": "泰式炒饭 • ผัดต้มยำ +10.- พริกเผา +10.-"
    }
  },
  {
    "id": 31,
    "seq": 122,
    "category": "cat-13",
    "categoryTh": "เมนูผัดหมี่ฮ่องกง",
    "basePrice": 60,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-31-1",
        "th": "ไก่",
        "en": "Chicken",
        "cn": "鸡肉",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-31-2",
        "th": "หมูชิ้น / หมูสับ",
        "en": "Sliced / Minced Pork",
        "cn": "猪肉片 / 猪肉末",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-31-3",
        "th": "หมูยอ",
        "en": "Thai Pork Sausage (Moo Yor)",
        "cn": "泰式猪肉扎肉",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-31-4",
        "th": "ลูกชิ้นหมู",
        "en": "Pork Meatballs",
        "cn": "猪肉丸",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-31-5",
        "th": "ไส้กรอก",
        "en": "Sausage",
        "cn": "香肠",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-31-6",
        "th": "เนื้อ",
        "en": "Beef",
        "cn": "牛肉",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-31-7",
        "th": "หมูกรอบ / สามชั้น",
        "en": "Crispy Pork / Pork Belly",
        "cn": "脆皮五花肉 / 五花肉",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-31-8",
        "th": "กุ้ง",
        "en": "Shrimp / Prawn",
        "cn": "虾仁",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-31-9",
        "th": "ปลาหมึก",
        "en": "Squid",
        "cn": "鱿鱼",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-31-10",
        "th": "ทะเล",
        "en": "Seafood",
        "cn": "海鲜",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 90
      }
    ],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว",
        "en": "Single Dish",
        "cn": "单份"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/hongkong-noodles.jpg",
    "name": {
      "th": "ผัดหมี่ฮ่องกง",
      "en": "Hong Kong Fried Noodles",
      "cn": "港式炒面"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 32,
    "seq": 132,
    "category": "cat-14",
    "categoryTh": "เมนูวุ้นเส้น",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-32-1",
        "th": "ผัดกะเพราวุ้นเส้นไก่",
        "en": "ผัดกะเพราวุ้นเส้นไก่",
        "cn": "ผัดกะเพราวุ้นเส้นไก่",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-32-2",
        "th": "ผัดกะเพราวุ้นเส้นหมูชิ้น / หมูสับ",
        "en": "ผัดกะเพราวุ้นเส้นหมูชิ้น / หมูสับ",
        "cn": "ผัดกะเพราวุ้นเส้นหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-32-3",
        "th": "ผัดกะเพราวุ้นเส้นหมูยอ",
        "en": "ผัดกะเพราวุ้นเส้นหมูยอ",
        "cn": "ผัดกะเพราวุ้นเส้นหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-32-4",
        "th": "ผัดกะเพราวุ้นเส้นลูกชิ้นหมู",
        "en": "ผัดกะเพราวุ้นเส้นลูกชิ้นหมู",
        "cn": "ผัดกะเพราวุ้นเส้นลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-32-5",
        "th": "ผัดกะเพราวุ้นเส้นไส้กรอก",
        "en": "ผัดกะเพราวุ้นเส้นไส้กรอก",
        "cn": "ผัดกะเพราวุ้นเส้นไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-32-6",
        "th": "ผัดกะเพราวุ้นเส้นเนื้อ",
        "en": "ผัดกะเพราวุ้นเส้นเนื้อ",
        "cn": "ผัดกะเพราวุ้นเส้นเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-32-7",
        "th": "ผัดกะเพราวุ้นเส้นหมูกรอบ / สามชั้น",
        "en": "ผัดกะเพราวุ้นเส้นหมูกรอบ / สามชั้น",
        "cn": "ผัดกะเพราวุ้นเส้นหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-32-8",
        "th": "ผัดกะเพราวุ้นเส้นกุ้ง",
        "en": "ผัดกะเพราวุ้นเส้นกุ้ง",
        "cn": "ผัดกะเพราวุ้นเส้นกุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-32-9",
        "th": "ผัดกะเพราวุ้นเส้นปลาหมึก",
        "en": "ผัดกะเพราวุ้นเส้นปลาหมึก",
        "cn": "ผัดกะเพราวุ้นเส้นปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-32-10",
        "th": "ผัดกะเพราวุ้นเส้นทะเล",
        "en": "ผัดกะเพราวุ้นเส้นทะเล",
        "cn": "ผัดกะเพราวุ้นเส้นทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/basil-noodles.JPG",
    "name": {
      "th": "ผัดกะเพราวุ้นเส้น",
      "en": "Holy Basil Glass Noodles",
      "cn": "打抛炒粉丝"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 33,
    "seq": 142,
    "category": "cat-15",
    "categoryTh": "เมนูสุกี้",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-33-1",
        "th": "สุกี้ไก่",
        "en": "สุกี้ไก่",
        "cn": "สุกี้ไก่",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-33-2",
        "th": "สุกี้หมูชิ้น / หมูสับ",
        "en": "สุกี้หมูชิ้น / หมูสับ",
        "cn": "สุกี้หมูชิ้น / หมูสับ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-33-3",
        "th": "สุกี้หมูยอ",
        "en": "สุกี้หมูยอ",
        "cn": "สุกี้หมูยอ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-33-4",
        "th": "สุกี้ลูกชิ้นหมู",
        "en": "สุกี้ลูกชิ้นหมู",
        "cn": "สุกี้ลูกชิ้นหมู",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-33-5",
        "th": "สุกี้ไส้กรอก",
        "en": "สุกี้ไส้กรอก",
        "cn": "สุกี้ไส้กรอก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-33-6",
        "th": "สุกี้เนื้อ",
        "en": "สุกี้เนื้อ",
        "cn": "สุกี้เนื้อ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-33-7",
        "th": "สุกี้หมูกรอบ / สามชั้น",
        "en": "สุกี้หมูกรอบ / สามชั้น",
        "cn": "สุกี้หมูกรอบ / สามชั้น",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-33-8",
        "th": "สุกี้กุ้ง",
        "en": "สุกี้กุ้ง",
        "cn": "สุกี้กุ้ง",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-33-9",
        "th": "สุกี้ปลาหมึก",
        "en": "สุกี้ปลาหมึก",
        "cn": "สุกี้ปลาหมึก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-33-10",
        "th": "สุกี้ทะเล",
        "en": "สุกี้ทะเล",
        "cn": "สุกี้ทะเล",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      }
    ],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว",
        "en": "Single Dish",
        "cn": "单份"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "ลูกค้าโปรดระบุ แห้ง/น้ำ",
    "image": "images/thai-suki.JPG",
    "name": {
      "th": "สุกี้ (แห้ง / น้ำ)",
      "en": "Thai Sukiyaki (Dry / Soup)",
      "cn": "泰式寿喜烧 (干炒/汤)"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้ • ลูกค้าโปรดระบุ แห้ง/น้ำ",
      "en": "Choose protein & serving style (On Rice / Side Dish) • ลูกค้าโปรดระบุ แห้ง/น้ำ",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜） • ลูกค้าโปรดระบุ แห้ง/น้ำ"
    }
  },
  {
    "id": 34,
    "seq": 152,
    "category": "cat-16",
    "categoryTh": "เมนูผัดไท",
    "basePrice": 60,
    "popular": true,
    "emoji": "🍜",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-34-1",
        "th": "ผัดไทไก่",
        "en": "ผัดไทไก่",
        "cn": "ผัดไทไก่",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-34-2",
        "th": "ผัดไทหมูชิ้น / หมูสับ",
        "en": "ผัดไทหมูชิ้น / หมูสับ",
        "cn": "ผัดไทหมูชิ้น / หมูสับ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-34-3",
        "th": "ผัดไทหมูยอ",
        "en": "ผัดไทหมูยอ",
        "cn": "ผัดไทหมูยอ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-34-4",
        "th": "ผัดไทลูกชิ้นหมู",
        "en": "ผัดไทลูกชิ้นหมู",
        "cn": "ผัดไทลูกชิ้นหมู",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-34-5",
        "th": "ผัดไทไส้กรอก",
        "en": "ผัดไทไส้กรอก",
        "cn": "ผัดไทไส้กรอก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 60
      },
      {
        "id": "v-34-6",
        "th": "ผัดไทเนื้อ",
        "en": "ผัดไทเนื้อ",
        "cn": "ผัดไทเนื้อ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-34-7",
        "th": "ผัดไทหมูกรอบ / สามชั้น",
        "en": "ผัดไทหมูกรอบ / สามชั้น",
        "cn": "ผัดไทหมูกรอบ / สามชั้น",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-34-8",
        "th": "ผัดไทกุ้ง",
        "en": "ผัดไทกุ้ง",
        "cn": "ผัดไทกุ้ง",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-34-9",
        "th": "ผัดไทปลาหมึก",
        "en": "ผัดไทปลาหมึก",
        "cn": "ผัดไทปลาหมึก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      },
      {
        "id": "v-34-10",
        "th": "ผัดไททะเล",
        "en": "ผัดไททะเล",
        "cn": "ผัดไททะเล",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 90
      }
    ],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว",
        "en": "Single Dish",
        "cn": "单份"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/padthai.jpg",
    "name": {
      "th": "ผัดไท",
      "en": "Pad Thai",
      "cn": "泰式炒河粉"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 35,
    "seq": 162,
    "category": "cat-17",
    "categoryTh": "เมนูผัดหมาล่า",
    "basePrice": 50,
    "popular": true,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-35-1",
        "th": "ผัดหมาล่าไก่",
        "en": "ผัดหมาล่าไก่",
        "cn": "ผัดหมาล่าไก่",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-35-2",
        "th": "ผัดหมาล่าหมูชิ้น / หมูสับ",
        "en": "ผัดหมาล่าหมูชิ้น / หมูสับ",
        "cn": "ผัดหมาล่าหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-35-3",
        "th": "ผัดหมาล่าหมูยอ",
        "en": "ผัดหมาล่าหมูยอ",
        "cn": "ผัดหมาล่าหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-35-4",
        "th": "ผัดหมาล่าลูกชิ้นหมู",
        "en": "ผัดหมาล่าลูกชิ้นหมู",
        "cn": "ผัดหมาล่าลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-35-5",
        "th": "ผัดหมาล่าไส้กรอก",
        "en": "ผัดหมาล่าไส้กรอก",
        "cn": "ผัดหมาล่าไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-35-6",
        "th": "ผัดหมาล่าเนื้อ",
        "en": "ผัดหมาล่าเนื้อ",
        "cn": "ผัดหมาล่าเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-35-7",
        "th": "ผัดหมาล่าหมูกรอบ / สามชั้น",
        "en": "ผัดหมาล่าหมูกรอบ / สามชั้น",
        "cn": "ผัดหมาล่าหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-35-8",
        "th": "ผัดหมาล่ากุ้ง",
        "en": "ผัดหมาล่ากุ้ง",
        "cn": "ผัดหมาล่ากุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-35-9",
        "th": "ผัดหมาล่าปลาหมึก",
        "en": "ผัดหมาล่าปลาหมึก",
        "cn": "ผัดหมาล่าปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-35-10",
        "th": "ผัดหมาล่าทะเล",
        "en": "ผัดหมาล่าทะเล",
        "cn": "ผัดหมาล่าทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "ทางร้าน ใส่ ต้นหอม หอมใหญ่ พริกแห้ง",
    "image": "images/หม่าล่า.jpg",
    "name": {
      "th": "ผัดหมาล่า",
      "en": "Mala Spicy Stir-Fry",
      "cn": "麻辣爆炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้ • ทางร้าน ใส่ ต้นหอม หอมใหญ่ พริกแห้ง",
      "en": "Choose protein & serving style (On Rice / Side Dish) • ทางร้าน ใส่ ต้นหอม หอมใหญ่ พริกแห้ง",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜） • ทางร้าน ใส่ ต้นหอม หอมใหญ่ พริกแห้ง"
    }
  },
  {
    "id": 36,
    "seq": 172,
    "category": "cat-18",
    "categoryTh": "เมนูผัดฉ่า",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-36-1",
        "th": "ไก่ผัดฉ่า",
        "en": "ไก่ผัดฉ่า",
        "cn": "ไก่ผัดฉ่า",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-36-2",
        "th": "ผัดฉ่าหมูชิ้น / หมูสับ",
        "en": "ผัดฉ่าหมูชิ้น / หมูสับ",
        "cn": "ผัดฉ่าหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-36-3",
        "th": "ผัดฉ่าหมูยอ",
        "en": "ผัดฉ่าหมูยอ",
        "cn": "ผัดฉ่าหมูยอ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-36-4",
        "th": "ผัดฉ่าลูกชิ้นหมู",
        "en": "ผัดฉ่าลูกชิ้นหมู",
        "cn": "ผัดฉ่าลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-36-5",
        "th": "ผัดฉ่าไส้กรอก",
        "en": "ผัดฉ่าไส้กรอก",
        "cn": "ผัดฉ่าไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-36-6",
        "th": "ผัดฉ่าเนื้อ",
        "en": "ผัดฉ่าเนื้อ",
        "cn": "ผัดฉ่าเนื้อ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-36-7",
        "th": "ผัดฉ่าหมูกรอบ / สามชั้น",
        "en": "ผัดฉ่าหมูกรอบ / สามชั้น",
        "cn": "ผัดฉ่าหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-36-8",
        "th": "ผัดฉ่ากุ้ง",
        "en": "ผัดฉ่ากุ้ง",
        "cn": "ผัดฉ่ากุ้ง",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-36-9",
        "th": "ผัดฉ่าปลาหมึก",
        "en": "ผัดฉ่าปลาหมึก",
        "cn": "ผัดฉ่าปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-36-10",
        "th": "ผัดฉ่าทะเล",
        "en": "ผัดฉ่าทะเล",
        "cn": "ผัดฉ่าทะเล",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/pad-cha.JPG",
    "name": {
      "th": "ผัดฉ่า",
      "en": "Spicy Herb Stir-Fry (Pad Cha)",
      "cn": "泰式香草辣炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 37,
    "seq": 182,
    "category": "cat-19",
    "categoryTh": "เมนูผัดกะปิ",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-37-1",
        "th": "ไก่ผัดกะปิ",
        "en": "ไก่ผัดกะปิ",
        "cn": "ไก่ผัดกะปิ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-37-2",
        "th": "หมูชิ้น / หมูสับ ผัดกะปิ",
        "en": "หมูชิ้น / หมูสับ ผัดกะปิ",
        "cn": "หมูชิ้น / หมูสับ ผัดกะปิ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-37-3",
        "th": "หมูยอผัดกะปิ",
        "en": "หมูยอผัดกะปิ",
        "cn": "หมูยอผัดกะปิ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-37-4",
        "th": "ลูกชิ้นหมูผัดกะปิ",
        "en": "ลูกชิ้นหมูผัดกะปิ",
        "cn": "ลูกชิ้นหมูผัดกะปิ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-37-5",
        "th": "ไส้กรอกผัดกะปิ",
        "en": "ไส้กรอกผัดกะปิ",
        "cn": "ไส้กรอกผัดกะปิ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-37-6",
        "th": "เนื้อผัดกะปิ",
        "en": "เนื้อผัดกะปิ",
        "cn": "เนื้อผัดกะปิ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-37-7",
        "th": "หมูกรอบ / สามชั้น ผัดกะปิ",
        "en": "หมูกรอบ / สามชั้น ผัดกะปิ",
        "cn": "หมูกรอบ / สามชั้น ผัดกะปิ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-37-8",
        "th": "กุ้งผัดกะปิ",
        "en": "กุ้งผัดกะปิ",
        "cn": "กุ้งผัดกะปิ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-37-9",
        "th": "ปลาหมึกผัดกะปิ",
        "en": "ปลาหมึกผัดกะปิ",
        "cn": "ปลาหมึกผัดกะปิ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-37-10",
        "th": "ทะเลผัดกะปิ",
        "en": "ทะเลผัดกะปิ",
        "cn": "ทะเลผัดกะปิ",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/shrimp-paste.JPG",
    "name": {
      "th": "ผัดกะปิ",
      "en": "Shrimp Paste Stir-Fry",
      "cn": "虾酱爆炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 38,
    "seq": 192,
    "category": "cat-20",
    "categoryTh": "เมนูคั่วพริกเกลือ",
    "basePrice": 50,
    "popular": true,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-38-1",
        "th": "ไก่คั่วพริกเกลือ",
        "en": "ไก่คั่วพริกเกลือ",
        "cn": "ไก่คั่วพริกเกลือ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-38-2",
        "th": "หมูชิ้น / หมูสับคั่วพริกเกลือ",
        "en": "หมูชิ้น / หมูสับคั่วพริกเกลือ",
        "cn": "หมูชิ้น / หมูสับคั่วพริกเกลือ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-38-3",
        "th": "หมูยอคั่วพริกเกลือ",
        "en": "หมูยอคั่วพริกเกลือ",
        "cn": "หมูยอคั่วพริกเกลือ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-38-4",
        "th": "ลูกชิ้นหมูคั่วพริกเกลือ",
        "en": "ลูกชิ้นหมูคั่วพริกเกลือ",
        "cn": "ลูกชิ้นหมูคั่วพริกเกลือ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-38-5",
        "th": "ไส้กรอกคั่วพริกเกลือ",
        "en": "ไส้กรอกคั่วพริกเกลือ",
        "cn": "ไส้กรอกคั่วพริกเกลือ",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-38-6",
        "th": "เนื้อคั่วพริกเกลือ",
        "en": "เนื้อคั่วพริกเกลือ",
        "cn": "เนื้อคั่วพริกเกลือ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-38-7",
        "th": "หมูกรอบ / สามชั้น คั่วพริกเกลือ",
        "en": "หมูกรอบ / สามชั้น คั่วพริกเกลือ",
        "cn": "หมูกรอบ / สามชั้น คั่วพริกเกลือ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-38-8",
        "th": "กุ้งคั่วพริกเกลือ",
        "en": "กุ้งคั่วพริกเกลือ",
        "cn": "กุ้งคั่วพริกเกลือ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-38-9",
        "th": "ปลาหมึกคั่วพริกเกลือ",
        "en": "ปลาหมึกคั่วพริกเกลือ",
        "cn": "ปลาหมึกคั่วพริกเกลือ",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-38-10",
        "th": "ทะเลคั่วพริกเกลือ",
        "en": "ทะเลคั่วพริกเกลือ",
        "cn": "ทะเลคั่วพริกเกลือ",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/chili-salt.JPG",
    "name": {
      "th": "คั่วพริกเกลือ",
      "en": "Chili & Salt Stir-Fry",
      "cn": "椒盐爆炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 39,
    "seq": 202,
    "category": "cat-21",
    "categoryTh": "เมนูผัดพริกเผา",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-39-1",
        "th": "ไก่ผัดพริกเผา",
        "en": "ไก่ผัดพริกเผา",
        "cn": "ไก่ผัดพริกเผา",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-39-2",
        "th": "หมูชิ้น / หมูสับ ผัดพริกเผา",
        "en": "หมูชิ้น / หมูสับ ผัดพริกเผา",
        "cn": "หมูชิ้น / หมูสับ ผัดพริกเผา",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-39-3",
        "th": "หมูยอผัดพริกเผา",
        "en": "หมูยอผัดพริกเผา",
        "cn": "หมูยอผัดพริกเผา",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-39-4",
        "th": "ลูกชิ้นหมูผัดพริกเผา",
        "en": "ลูกชิ้นหมูผัดพริกเผา",
        "cn": "ลูกชิ้นหมูผัดพริกเผา",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-39-5",
        "th": "ไส้กรอกผัดพริกเผา",
        "en": "ไส้กรอกผัดพริกเผา",
        "cn": "ไส้กรอกผัดพริกเผา",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-39-6",
        "th": "เนื้อผัดพริกเผา",
        "en": "เนื้อผัดพริกเผา",
        "cn": "เนื้อผัดพริกเผา",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-39-7",
        "th": "หมูกรอบ / สามชั้น ผัดพริกเผา",
        "en": "หมูกรอบ / สามชั้น ผัดพริกเผา",
        "cn": "หมูกรอบ / สามชั้น ผัดพริกเผา",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-39-8",
        "th": "กุ้งผัดพริกเผา",
        "en": "กุ้งผัดพริกเผา",
        "cn": "กุ้งผัดพริกเผา",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-39-9",
        "th": "ปลาหมึกผัดพริกเผา",
        "en": "ปลาหมึกผัดพริกเผา",
        "cn": "ปลาหมึกผัดพริกเผา",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-39-10",
        "th": "ทะเลผัดพริกเผา",
        "en": "ทะเลผัดพริกเผา",
        "cn": "ทะเลผัดพริกเผา",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/ผัดพริกเผา.png",
    "name": {
      "th": "ผัดพริกเผา",
      "en": "Roasted Chili Paste Stir-Fry",
      "cn": "辣椒酱爆炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 40,
    "seq": 212,
    "category": "cat-22",
    "categoryTh": "เมนูผัดต้มยำแห้ง",
    "basePrice": 60,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-40-1",
        "th": "ไก่ผัดต้มยำแห้ง",
        "en": "ไก่ผัดต้มยำแห้ง",
        "cn": "ไก่ผัดต้มยำแห้ง",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-40-2",
        "th": "หมูชิ้น / หมูสับ ผัดต้มยำแห้ง",
        "en": "หมูชิ้น / หมูสับ ผัดต้มยำแห้ง",
        "cn": "หมูชิ้น / หมูสับ ผัดต้มยำแห้ง",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-40-3",
        "th": "หมูยอผัดต้มยำแห้ง",
        "en": "หมูยอผัดต้มยำแห้ง",
        "cn": "หมูยอผัดต้มยำแห้ง",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-40-4",
        "th": "ลูกชิ้นหมูผัดต้มยำแห้ง",
        "en": "ลูกชิ้นหมูผัดต้มยำแห้ง",
        "cn": "ลูกชิ้นหมูผัดต้มยำแห้ง",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-40-5",
        "th": "ไส้กรอกผัดต้มยำแห้ง",
        "en": "ไส้กรอกผัดต้มยำแห้ง",
        "cn": "ไส้กรอกผัดต้มยำแห้ง",
        "ricePrice": 60,
        "dishPrice": 120,
        "singlePrice": null
      },
      {
        "id": "v-40-6",
        "th": "เนื้อผัดต้มยำแห้ง",
        "en": "เนื้อผัดต้มยำแห้ง",
        "cn": "เนื้อผัดต้มยำแห้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-40-7",
        "th": "หมูกรอบ / สามชั้นผัดต้มยำแห้ง",
        "en": "หมูกรอบ / สามชั้นผัดต้มยำแห้ง",
        "cn": "หมูกรอบ / สามชั้นผัดต้มยำแห้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-40-8",
        "th": "กุ้งผัดต้มยำแห้ง",
        "en": "กุ้งผัดต้มยำแห้ง",
        "cn": "กุ้งผัดต้มยำแห้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-40-9",
        "th": "ปลาหมึกผัดต้มยำแห้ง",
        "en": "ปลาหมึกผัดต้มยำแห้ง",
        "cn": "ปลาหมึกผัดต้มยำแห้ง",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      },
      {
        "id": "v-40-10",
        "th": "ทะเลผัดต้มยำแห้ง",
        "en": "ทะเลผัดต้มยำแห้ง",
        "cn": "ทะเลผัดต้มยำแห้ง",
        "ricePrice": 90,
        "dishPrice": 160,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/ต้มยำแห้ง.jpg",
    "name": {
      "th": "ผัดต้มยำแห้ง",
      "en": "Dry Tom Yum Stir-Fry",
      "cn": "干炒冬阴功味"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 41,
    "seq": 222,
    "category": "cat-23",
    "categoryTh": "เมนูผัดน้ำมันหอย",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-41-1",
        "th": "ไก่ผัดน้ำมันหอย",
        "en": "ไก่ผัดน้ำมันหอย",
        "cn": "ไก่ผัดน้ำมันหอย",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-41-2",
        "th": "หมูชิ้น / หมูสับ ผัดน้ำมันหอย",
        "en": "หมูชิ้น / หมูสับ ผัดน้ำมันหอย",
        "cn": "หมูชิ้น / หมูสับ ผัดน้ำมันหอย",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-41-3",
        "th": "หมูยอผัดน้ำมันหอย",
        "en": "หมูยอผัดน้ำมันหอย",
        "cn": "หมูยอผัดน้ำมันหอย",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-41-4",
        "th": "ลูกชิ้นหมูผัดน้ำมันหอย",
        "en": "ลูกชิ้นหมูผัดน้ำมันหอย",
        "cn": "ลูกชิ้นหมูผัดน้ำมันหอย",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-41-5",
        "th": "ไส้กรอกผัดน้ำมันหอย",
        "en": "ไส้กรอกผัดน้ำมันหอย",
        "cn": "ไส้กรอกผัดน้ำมันหอย",
        "ricePrice": 50,
        "dishPrice": 100,
        "singlePrice": null
      },
      {
        "id": "v-41-6",
        "th": "เนื้อผัดผัดน้ำมันหอย",
        "en": "เนื้อผัดผัดน้ำมันหอย",
        "cn": "เนื้อผัดผัดน้ำมันหอย",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-41-7",
        "th": "หมูกรอบ / สามชั้น ผัดน้ำมันหอย",
        "en": "หมูกรอบ / สามชั้น ผัดน้ำมันหอย",
        "cn": "หมูกรอบ / สามชั้น ผัดน้ำมันหอย",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-41-8",
        "th": "กุ้งผัดน้ำมันหอย",
        "en": "กุ้งผัดน้ำมันหอย",
        "cn": "กุ้งผัดน้ำมันหอย",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-41-9",
        "th": "ปลาหมึกผัดน้ำมันหอย",
        "en": "ปลาหมึกผัดน้ำมันหอย",
        "cn": "ปลาหมึกผัดน้ำมันหอย",
        "ricePrice": 70,
        "dishPrice": 140,
        "singlePrice": null
      },
      {
        "id": "v-41-10",
        "th": "ทะเลผัดน้ำมันหอย",
        "en": "ทะเลผัดน้ำมันหอย",
        "cn": "ทะเลผัดน้ำมันหอย",
        "ricePrice": 80,
        "dishPrice": 150,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "ทางร้าน ใส่ เห็ด และ ต้นหอม",
    "image": "images/ผัดน้ำมันหอย.jpg",
    "name": {
      "th": "ผัดน้ำมันหอย",
      "en": "Oyster Sauce Stir-Fry",
      "cn": "蚝油爆炒"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้ • ทางร้าน ใส่ เห็ด และ ต้นหอม",
      "en": "Choose protein & serving style (On Rice / Side Dish) • ทางร้าน ใส่ เห็ด และ ต้นหอม",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜） • ทางร้าน ใส่ เห็ด และ ต้นหอม"
    }
  },
  {
    "id": 42,
    "seq": 232,
    "category": "cat-24",
    "categoryTh": "เมนูทอด",
    "basePrice": 65,
    "popular": false,
    "emoji": "🍤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 65
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 80
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-42.jpg",
    "name": {
      "th": "ข้าวหมูทอดบ้านแม่",
      "en": "Mom's Fried Pork on Rice",
      "cn": "家常炸猪肉盖饭"
    },
    "desc": {
      "th": "เมนูทอด",
      "en": "Deep-Fried Dishes",
      "cn": "香炸美食"
    }
  },
  {
    "id": 43,
    "seq": 233,
    "category": "cat-24",
    "categoryTh": "เมนูทอด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 100
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-43.jpg",
    "name": {
      "th": "ไก่ชุปแป้งทอด (อกไก่)",
      "en": "Crispy Battered Chicken Breast",
      "cn": "香酥炸鸡胸肉"
    },
    "desc": {
      "th": "เมนูทอด",
      "en": "Deep-Fried Dishes",
      "cn": "香炸美食"
    }
  },
  {
    "id": 44,
    "seq": 234,
    "category": "cat-24",
    "categoryTh": "เมนูทอด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 100
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-44.jpg",
    "name": {
      "th": "หมูชิ้นชุปแป้งทอด",
      "en": "Crispy Battered Pork Slices",
      "cn": "香酥炸猪肉片"
    },
    "desc": {
      "th": "เมนูทอด",
      "en": "Deep-Fried Dishes",
      "cn": "香炸美食"
    }
  },
  {
    "id": 45,
    "seq": 235,
    "category": "cat-24",
    "categoryTh": "เมนูทอด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 100
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-45.jpg",
    "name": {
      "th": "หมูยอทอด",
      "en": "Fried Moo Yor Sausage",
      "cn": "炸泰式猪肉扎肉"
    },
    "desc": {
      "th": "เมนูทอด",
      "en": "Deep-Fried Dishes",
      "cn": "香炸美食"
    }
  },
  {
    "id": 46,
    "seq": 236,
    "category": "cat-24",
    "categoryTh": "เมนูทอด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 100
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-46.jpg",
    "name": {
      "th": "ไส้กรอกทอด",
      "en": "Fried Sausage",
      "cn": "炸香肠"
    },
    "desc": {
      "th": "เมนูทอด",
      "en": "Deep-Fried Dishes",
      "cn": "香炸美食"
    }
  },
  {
    "id": 47,
    "seq": 237,
    "category": "cat-24",
    "categoryTh": "เมนูทอด",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 100
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-47.jpg",
    "name": {
      "th": "กุนเชียงทอด",
      "en": "Fried Chinese Sausage",
      "cn": "炸腊肠"
    },
    "desc": {
      "th": "เมนูทอด",
      "en": "Deep-Fried Dishes",
      "cn": "香炸美食"
    }
  },
  {
    "id": 48,
    "seq": 238,
    "category": "cat-25",
    "categoryTh": "เมนูราดหน้า",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍜",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-48-1",
        "th": "ราดหน้าไก่",
        "en": "ราดหน้าไก่ (Thai Chicken Gravy Noodles)",
        "cn": "ราดหน้าไก่ 鸡肉烩面",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-48-2",
        "th": "ราดหน้าหมูชิ้น / หมูสับ",
        "en": "ราดหน้าหมูชิ้น / หมูสับ",
        "cn": "ราดหน้าหมูชิ้น / หมูสับ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-48-3",
        "th": "ราดหน้าหมูยอ",
        "en": "ราดหน้าหมูยอ",
        "cn": "ราดหน้าหมูยอ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-48-4",
        "th": "ราดหน้าลูกชิ้นหมู",
        "en": "ราดหน้าลูกชิ้นหมู",
        "cn": "ราดหน้าลูกชิ้นหมู",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-48-5",
        "th": "ราดหน้าไส้กรอก",
        "en": "ราดหน้าไส้กรอก",
        "cn": "ราดหน้าไส้กรอก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-48-6",
        "th": "ราดหน้าเนื้อ",
        "en": "ราดหน้าเนื้อ",
        "cn": "ราดหน้าเนื้อ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-48-7",
        "th": "ราดหน้าหมูกรอบ / สามชั้น",
        "en": "ราดหน้าหมูกรอบ / สามชั้น",
        "cn": "ราดหน้าหมูกรอบ / สามชั้น",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-48-8",
        "th": "ราดหน้ากุ้ง",
        "en": "ราดหน้ากุ้ง",
        "cn": "ราดหน้ากุ้ง",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-48-9",
        "th": "ราดหน้าปลาหมึก",
        "en": "ราดหน้าปลาหมึก",
        "cn": "ราดหน้าปลาหมึก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-48-10",
        "th": "ราดหน้าทะเล",
        "en": "ราดหน้าทะเล",
        "cn": "ราดหน้าทะเล",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      }
    ],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว",
        "en": "Single Dish",
        "cn": "单份"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/rad-na.JPG",
    "name": {
      "th": "ราดหน้า",
      "en": "Noodles in Gravy (Rad Na)",
      "cn": "泰式勾芡烩粉"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 49,
    "seq": 248,
    "category": "cat-26",
    "categoryTh": "เมนูผัดมาม่า",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍜",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-49-1",
        "th": "ผัดไก่",
        "en": "ผัดไก่",
        "cn": "ผัดไก่",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-49-2",
        "th": "ผัดหมูชิ้น / หมูสับ",
        "en": "ผัดหมูชิ้น / หมูสับ",
        "cn": "ผัดหมูชิ้น / หมูสับ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-49-3",
        "th": "ผัดหมูยอ",
        "en": "ผัดหมูยอ",
        "cn": "ผัดหมูยอ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-49-4",
        "th": "ผัดลูกชิ้นหมู",
        "en": "ผัดลูกชิ้นหมู",
        "cn": "ผัดลูกชิ้นหมู",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-49-5",
        "th": "ผัดไส้กรอก",
        "en": "ผัดไส้กรอก",
        "cn": "ผัดไส้กรอก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-49-6",
        "th": "ผัดเนื้อ",
        "en": "ผัดเนื้อ",
        "cn": "ผัดเนื้อ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-49-7",
        "th": "ผัดหมูกรอบ / สามชั้น",
        "en": "ผัดหมูกรอบ / สามชั้น",
        "cn": "ผัดหมูกรอบ / สามชั้น",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-49-8",
        "th": "ผัดกุ้ง",
        "en": "ผัดกุ้ง",
        "cn": "ผัดกุ้ง",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-49-9",
        "th": "ผัดปลาหมึก",
        "en": "ผัดปลาหมึก",
        "cn": "ผัดปลาหมึก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-49-10",
        "th": "ผัดทะเล",
        "en": "ผัดทะเล",
        "cn": "ผัดทะเล",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      }
    ],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว",
        "en": "Single Dish",
        "cn": "单份"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "ผัดน้ำมันหอย / ผัดกะเพรา / | ผัดผงกะหรี่ +10.- / ผัดน้ำพริกเผา +10.- / ผัดต้มยำ +10.-",
    "image": "images/ผัดม่ามา.JPG",
    "name": {
      "th": "ผัดมาม่า",
      "en": "Stir-Fried Instant Noodles",
      "cn": "炒方便面"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้ • ผัดน้ำมันหอย / ผัดกะเพรา / | ผัดผงกะหรี่ +10.- / ผัดน้ำพริกเผา +10.- / ผัดต้มยำ +10.-",
      "en": "Choose protein & serving style (On Rice / Side Dish) • ผัดน้ำมันหอย / ผัดกะเพรา / | ผัดผงกะหรี่ +10.- / ผัดน้ำพริกเผา +10.- / ผัดต้มยำ +10.-",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜） • ผัดน้ำมันหอย / ผัดกะเพรา / | ผัดผงกะหรี่ +10.- / ผัดน้ำพริกเผา +10.- / ผัดต้มยำ +10.-"
    }
  },
  {
    "id": 50,
    "seq": 258,
    "category": "cat-27",
    "categoryTh": "เมนูไข่",
    "basePrice": 40,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-50-1",
        "th": "ไข่เจียว (แบบนิ่ม / แบบกรอบ)",
        "en": "Thai Omelette (Soft / Crispy)",
        "cn": "泰式煎蛋 (软嫩 / 酥脆)",
        "ricePrice": 40,
        "dishPrice": 60,
        "singlePrice": null
      },
      {
        "id": "v-50-2",
        "th": "ไข่เจียวไก่",
        "en": "ไข่เจียวไก่",
        "cn": "ไข่เจียวไก่",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-50-3",
        "th": "ไข่เจียวหมูชิ้น / หมูสับ",
        "en": "ไข่เจียวหมูชิ้น / หมูสับ",
        "cn": "ไข่เจียวหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-50-4",
        "th": "ไข่เจียวหมูยอ",
        "en": "ไข่เจียวหมูยอ",
        "cn": "ไข่เจียวหมูยอ",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-50-5",
        "th": "ไข่เจียวลูกชิ้นหมู",
        "en": "ไข่เจียวลูกชิ้นหมู",
        "cn": "ไข่เจียวลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-50-6",
        "th": "ไข่เจียวไส้กรอก",
        "en": "ไข่เจียวไส้กรอก",
        "cn": "ไข่เจียวไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-50-7",
        "th": "ไข่เจียวเนื้อ",
        "en": "ไข่เจียวเนื้อ",
        "cn": "ไข่เจียวเนื้อ",
        "ricePrice": 60,
        "dishPrice": 80,
        "singlePrice": null
      },
      {
        "id": "v-50-8",
        "th": "ไข่เจียวหมูกรอบ / สามชั้น",
        "en": "ไข่เจียวหมูกรอบ / สามชั้น",
        "cn": "ไข่เจียวหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 90,
        "singlePrice": null
      },
      {
        "id": "v-50-9",
        "th": "ไข่เจียวกุ้ง",
        "en": "ไข่เจียวกุ้ง",
        "cn": "ไข่เจียวกุ้ง",
        "ricePrice": 70,
        "dishPrice": 90,
        "singlePrice": null
      },
      {
        "id": "v-50-10",
        "th": "ไข่เจียวปลาหมึก",
        "en": "ไข่เจียวปลาหมึก",
        "cn": "ไข่เจียวปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 90,
        "singlePrice": null
      },
      {
        "id": "v-50-11",
        "th": "ไข่เจียวทะเล",
        "en": "ไข่เจียวทะเล",
        "cn": "ไข่เจียวทะเล",
        "ricePrice": 80,
        "dishPrice": 100,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/kai-jeow.JPG",
    "name": {
      "th": "ไข่เจียว",
      "en": "Thai Omelette (Kai Jeow)",
      "cn": "泰式煎蛋"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 51,
    "seq": 269,
    "category": "cat-28",
    "categoryTh": "ไข่ข้น",
    "basePrice": 40,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-51-1",
        "th": "ไข่ข้น",
        "en": "Creamy Egg",
        "cn": "滑嫩蛋",
        "ricePrice": 40,
        "dishPrice": 60,
        "singlePrice": null
      },
      {
        "id": "v-51-2",
        "th": "ไข่ข้นไก่",
        "en": "ไข่ข้นไก่",
        "cn": "ไข่ข้นไก่",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-51-3",
        "th": "ไข่ข้นหมูชิ้น / หมูสับ",
        "en": "ไข่ข้นหมูชิ้น / หมูสับ",
        "cn": "ไข่ข้นหมูชิ้น / หมูสับ",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-51-4",
        "th": "ไข่ข้นหมูยอ",
        "en": "ไข่ข้นหมูยอ",
        "cn": "ไข่ข้นหมูยอ",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-51-5",
        "th": "ไข่ข้นลูกชิ้นหมู",
        "en": "ไข่ข้นลูกชิ้นหมู",
        "cn": "ไข่ข้นลูกชิ้นหมู",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-51-6",
        "th": "ไข่ข้นไส้กรอก",
        "en": "ไข่ข้นไส้กรอก",
        "cn": "ไข่ข้นไส้กรอก",
        "ricePrice": 50,
        "dishPrice": 70,
        "singlePrice": null
      },
      {
        "id": "v-51-7",
        "th": "ไข่ข้นเนื้อ",
        "en": "ไข่ข้นเนื้อ",
        "cn": "ไข่ข้นเนื้อ",
        "ricePrice": 60,
        "dishPrice": 80,
        "singlePrice": null
      },
      {
        "id": "v-51-8",
        "th": "ไข่ข้นหมูกรอบ / สามชั้น",
        "en": "ไข่ข้นหมูกรอบ / สามชั้น",
        "cn": "ไข่ข้นหมูกรอบ / สามชั้น",
        "ricePrice": 70,
        "dishPrice": 90,
        "singlePrice": null
      },
      {
        "id": "v-51-9",
        "th": "ไข่ข้นกุ้ง",
        "en": "ไข่ข้นกุ้ง",
        "cn": "ไข่ข้นกุ้ง",
        "ricePrice": 70,
        "dishPrice": 90,
        "singlePrice": null
      },
      {
        "id": "v-51-10",
        "th": "ไข่ข้นปลาหมึก",
        "en": "ไข่ข้นปลาหมึก",
        "cn": "ไข่ข้นปลาหมึก",
        "ricePrice": 70,
        "dishPrice": 90,
        "singlePrice": null
      },
      {
        "id": "v-51-11",
        "th": "ไข่ข้นทะเล",
        "en": "ไข่ข้นทะเล",
        "cn": "ไข่ข้นทะเล",
        "ricePrice": 80,
        "dishPrice": 100,
        "singlePrice": null
      }
    ],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭"
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/kaikhon.jpg",
    "name": {
      "th": "ไข่ข้น",
      "en": "Creamy Soft Omelette (Kai Khon)",
      "cn": "泰式滑嫩蛋"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 52,
    "seq": 280,
    "category": "cat-29",
    "categoryTh": "เมนูไข่ เพิ่มเติม",
    "basePrice": 30,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 30
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/ข้าวไข่ดาว.jpg",
    "name": {
      "th": "ข้าวไข่ดาว 2 ฟอง",
      "en": "2 Fried Eggs on Rice",
      "cn": "双荷包蛋盖饭"
    },
    "desc": {
      "th": "เมนูไข่ เพิ่มเติม",
      "en": "Special Egg Dishes",
      "cn": "特色鸡蛋料理"
    }
  },
  {
    "id": 53,
    "seq": 281,
    "category": "cat-29",
    "categoryTh": "เมนูไข่ เพิ่มเติม",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 100
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/fermented.JPG",
    "name": {
      "th": "แหนมผัดไข่",
      "en": "Stir-Fried Fermented Pork with Egg",
      "cn": "酸肉炒蛋"
    },
    "desc": {
      "th": "เมนูไข่ เพิ่มเติม",
      "en": "Special Egg Dishes",
      "cn": "特色鸡蛋料理"
    }
  },
  {
    "id": 54,
    "seq": 282,
    "category": "cat-29",
    "categoryTh": "เมนูไข่ เพิ่มเติม",
    "basePrice": 60,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 60
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 120
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-54.jpg",
    "name": {
      "th": "แหนมผัดไข่ใส่วุ้นเส้น",
      "en": "Stir-Fried Fermented Pork, Egg & Glass Noodles",
      "cn": "酸肉炒蛋加粉丝"
    },
    "desc": {
      "th": "เมนูไข่ เพิ่มเติม",
      "en": "Special Egg Dishes",
      "cn": "特色鸡蛋料理"
    }
  },
  {
    "id": 55,
    "seq": 283,
    "category": "cat-29",
    "categoryTh": "เมนูไข่ เพิ่มเติม",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 80
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/dish-55.jpg",
    "name": {
      "th": "มะเขือเทศผัดไข่",
      "en": "Stir-Fried Tomato & Egg",
      "cn": "番茄炒蛋"
    },
    "desc": {
      "th": "เมนูไข่ เพิ่มเติม",
      "en": "Special Egg Dishes",
      "cn": "特色鸡蛋料理"
    }
  },
  {
    "id": 56,
    "seq": 284,
    "category": "cat-29",
    "categoryTh": "เมนูไข่ เพิ่มเติม",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍳",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "rice",
        "th": "ราดข้าว",
        "en": "On Rice",
        "cn": "盖饭",
        "price": 50
      },
      {
        "mode": "dish",
        "th": "กับข้าว",
        "en": "Side Dish (A la Carte)",
        "cn": "单点菜",
        "price": 80
      }
    ],
    "hasSpice": false,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/glass-egg.jpg",
    "name": {
      "th": "วุ้นเส้นผัดไข่",
      "en": "Stir-Fried Glass Noodles with Egg",
      "cn": "粉丝炒蛋"
    },
    "desc": {
      "th": "เมนูไข่ เพิ่มเติม",
      "en": "Special Egg Dishes",
      "cn": "特色鸡蛋料理"
    }
  },
  {
    "id": 57,
    "seq": 285,
    "category": "cat-30",
    "categoryTh": "เมนูผัดซีอิ๊ว",
    "basePrice": 50,
    "popular": false,
    "emoji": "🍜",
    "hasVariants": true,
    "variants": [
      {
        "id": "v-57-1",
        "th": "ผัดไก่",
        "en": "ผัดไก่",
        "cn": "ผัดไก่",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-57-2",
        "th": "ผัดหมูชิ้น / หมูสับ",
        "en": "ผัดหมูชิ้น / หมูสับ",
        "cn": "ผัดหมูชิ้น / หมูสับ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-57-3",
        "th": "ผัดหมูยอ",
        "en": "ผัดหมูยอ",
        "cn": "ผัดหมูยอ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-57-4",
        "th": "ผัดลูกชิ้นหมู",
        "en": "ผัดลูกชิ้นหมู",
        "cn": "ผัดลูกชิ้นหมู",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-57-5",
        "th": "ผัดไส้กรอก",
        "en": "ผัดไส้กรอก",
        "cn": "ผัดไส้กรอก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 50
      },
      {
        "id": "v-57-6",
        "th": "ผัดเนื้อ",
        "en": "ผัดเนื้อ",
        "cn": "ผัดเนื้อ",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-57-7",
        "th": "ผัดหมูกรอบ / สามชั้น",
        "en": "ผัดหมูกรอบ / สามชั้น",
        "cn": "ผัดหมูกรอบ / สามชั้น",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-57-8",
        "th": "ผัดกุ้ง",
        "en": "ผัดกุ้ง",
        "cn": "ผัดกุ้ง",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-57-9",
        "th": "ผัดปลาหมึก",
        "en": "ผัดปลาหมึก",
        "cn": "ผัดปลาหมึก",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 70
      },
      {
        "id": "v-57-10",
        "th": "ผัดทะเล",
        "en": "ผัดทะเล",
        "cn": "ผัดทะเล",
        "ricePrice": null,
        "dishPrice": null,
        "singlePrice": 80
      }
    ],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว",
        "en": "Single Dish",
        "cn": "单份"
      }
    ],
    "hasSpice": true,
    "hasAddon": true,
    "noteTh": "",
    "image": "images/soy-sauce.JPG",
    "name": {
      "th": "ผัดซีอิ๊ว",
      "en": "Soy Sauce Stir-Fried Noodles",
      "cn": "酱油炒粉"
    },
    "desc": {
      "th": "เลือกเนื้อสัตว์และรูปแบบ (ราดข้าว / กับข้าว) ได้",
      "en": "Choose protein & serving style (On Rice / Side Dish)",
      "cn": "可选肉类与点餐方式（盖饭 / 单点菜）"
    }
  },
  {
    "id": 58,
    "seq": 295,
    "category": "cat-31",
    "categoryTh": "Topping",
    "basePrice": 10,
    "popular": false,
    "emoji": "🥤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 10
      }
    ],
    "hasSpice": false,
    "hasAddon": false,
    "noteTh": "พิเศษ +20.- ทุกเมนู",
    "image": "images/fried-egg.JPG",
    "name": {
      "th": "ไข่ดาว",
      "en": "Fried Egg",
      "cn": "煎荷包蛋"
    },
    "desc": {
      "th": "Topping • พิเศษ +20.- ทุกเมนู",
      "en": "Toppings & Drinks • พิเศษ +20.- ทุกเมนู",
      "cn": "加料 / 主食 / 饮品 • พิเศษ +20.- ทุกเมนู"
    }
  },
  {
    "id": 59,
    "seq": 296,
    "category": "cat-31",
    "categoryTh": "Topping",
    "basePrice": 15,
    "popular": false,
    "emoji": "🥤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 15
      }
    ],
    "hasSpice": false,
    "hasAddon": false,
    "noteTh": "พิเศษ +20.- ทุกเมนู",
    "image": "images/kaikhon.jpg",
    "name": {
      "th": "ไข่ข้น",
      "en": "Creamy Egg",
      "cn": "滑嫩蛋"
    },
    "desc": {
      "th": "Topping • พิเศษ +20.- ทุกเมนู",
      "en": "Toppings & Drinks • พิเศษ +20.- ทุกเมนู",
      "cn": "加料 / 主食 / 饮品 • พิเศษ +20.- ทุกเมนู"
    }
  },
  {
    "id": 60,
    "seq": 297,
    "category": "cat-31",
    "categoryTh": "Topping",
    "basePrice": 15,
    "popular": false,
    "emoji": "🥤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 15
      }
    ],
    "hasSpice": false,
    "hasAddon": false,
    "noteTh": "พิเศษ +20.- ทุกเมนู",
    "image": "images/kai-jeow.JPG",
    "name": {
      "th": "ไข่เจียว",
      "en": "Thai Omelette",
      "cn": "泰式煎蛋"
    },
    "desc": {
      "th": "Topping • พิเศษ +20.- ทุกเมนู",
      "en": "Toppings & Drinks • พิเศษ +20.- ทุกเมนู",
      "cn": "加料 / 主食 / 饮品 • พิเศษ +20.- ทุกเมนู"
    }
  },
  {
    "id": 61,
    "seq": 298,
    "category": "cat-31",
    "categoryTh": "Topping",
    "basePrice": 10,
    "popular": false,
    "emoji": "🥤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 10
      }
    ],
    "hasSpice": false,
    "hasAddon": false,
    "noteTh": "พิเศษ +20.- ทุกเมนู",
    "image": "images/rice.jpg",
    "name": {
      "th": "ข้าวเปล่า",
      "en": "Steamed Jasmine Rice",
      "cn": "白米饭"
    },
    "desc": {
      "th": "Topping • พิเศษ +20.- ทุกเมนู",
      "en": "Toppings & Drinks • พิเศษ +20.- ทุกเมนู",
      "cn": "加料 / 主食 / 饮品 • พิเศษ +20.- ทุกเมนู"
    }
  },
  {
    "id": 62,
    "seq": 299,
    "category": "cat-31",
    "categoryTh": "Topping",
    "basePrice": 10,
    "popular": false,
    "emoji": "🥤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 10
      }
    ],
    "hasSpice": false,
    "hasAddon": false,
    "noteTh": "พิเศษ +20.- ทุกเมนู",
    "image": "images/water.jpg",
    "name": {
      "th": "น้ำเปล่า",
      "en": "Drinking Water",
      "cn": "饮用水"
    },
    "desc": {
      "th": "Topping • พิเศษ +20.- ทุกเมนู",
      "en": "Toppings & Drinks • พิเศษ +20.- ทุกเมนู",
      "cn": "加料 / 主食 / 饮品 • พิเศษ +20.- ทุกเมนู"
    }
  },
  {
    "id": 63,
    "seq": 300,
    "category": "cat-31",
    "categoryTh": "Topping",
    "basePrice": 20,
    "popular": false,
    "emoji": "🥤",
    "hasVariants": false,
    "variants": [],
    "servingModes": [
      {
        "mode": "single",
        "th": "จานเดียว / รายการ",
        "en": "Single Item",
        "cn": "单份",
        "price": 20
      }
    ],
    "hasSpice": false,
    "hasAddon": false,
    "noteTh": "พิเศษ +20.- ทุกเมนู",
    "image": "images/soft-drink.jpg",
    "name": {
      "th": "น้ำอัดลม",
      "en": "Soft Drink / Soda",
      "cn": "碳酸饮料"
    },
    "desc": {
      "th": "Topping • พิเศษ +20.- ทุกเมนู",
      "en": "Toppings & Drinks • พิเศษ +20.- ทุกเมนู",
      "cn": "加料 / 主食 / 饮品 • พิเศษ +20.- ทุกเมนู"
    }
  }
];