import { Product, SiteSettings, StrainType } from './types';

// --- ASSETS & CONFIG ---
export const IMAGES = {
  HERO_BG: "https://fs.hubspotusercontent00.net/hubfs/6063852/CBDBanner-1.jpg",
  HERO_PLANT: "https://png.pngtree.com/png-vector/20230906/ourmid/pngtree-cannabis-plant-isolated-png-image_10006764.png",
  SMOKE_TEXTURE: "https://raw.githubusercontent.com/SochavaAG/example-my-code/master/pens/animation-smoke-fog/smoke.png",
  LEAF_DISPLAY: "https://images.stockcake.com/public/7/e/f/7ef513ec-9afa-49e4-bb57-6463f8c8f622_large/cannabis-leaf-display-stockcake.jpg",
  BUD_CLOSEUP_1: "https://img.freepik.com/premium-photo/medical-marijuana-flower-cannabis-flower-bud-weed-strain_1048944-28667331.jpg",
  BUD_CLOSEUP_2: "https://media.istockphoto.com/id/1313663860/photo/indoor-planting-of-marijuana-of-the-amnesia-haze-type.jpg?s=612x612&w=0&k=20&c=TmmRao_f2V_YtI5bU8nGpmfllMxNTEEDMiV4mqB1Jpc=",
  AI_CULTIVATION: "https://img.freepik.com/free-photo/cultivation-cannabis-natural-environment-created-with-help-generative-ai-technology_185193-161950.jpg?semt=ais_hybrid&w=740&q=80",
  TEXTURE_BG: "https://media.istockphoto.com/id/1147128047/photo/marijuana-cannabis-leaf-background.jpg?s=612x612&w=0&k=20&c=woKbMR-Hxj72CJ2pHOdfmpaGM8sDKr9QE1phw4ugJEA=",
};

export const CATEGORY_IMAGES: Record<string, string> = {
  'Cannabis': "https://highgradeonly.com/wp-content/uploads/2022/03/gkm_feature_1x1-1024x1024.jpg",
  'Craft Cannabis Flowers': "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Punch-funk-craft-strain-500x500.jpg",
  'Shake n Trim': "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg",
  'Concentrates': "https://greensativa.com/wp-content/uploads/2024/03/close-up-image-of-cannabis-concentrates.jpg",
  'Edibles': "https://highroadedibles.imgix.net/Consumer/Cannabis-Products/HighRoadEdibles_09.202417691.jpg?auto=format&fit=clip&q=80&w=736",
  'Vapes': "https://cheechandchong.com/cdn/shop/articles/cheech-and-chong-vapes_ce0f0ba5-2bd2-4dfb-b94b-734322af824b.webp?v=1746117933&width=1100",
  'CBD': "https://chillbud.qodeinteractive.com/wp-content/uploads/2022/05/shop-img1.jpg",
  'Accessories': "https://www.gearpatrol.com/wp-content/uploads/sites/2/2023/04/Best-Rolling-Papers-Refresh-rolling-paper-packs-gold-joint-Lead-jpg.webp?w=1200&h=1080&crop=1",
  'Bulk': "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg"
};

export const INITIAL_SETTINGS: SiteSettings = {
  primaryColor: '#059669', // Emerald 600
  announcementText: 'FREE SHIPPING ON ORDERS OVER $150 | BULK PRICING AVAILABLE',
  heroHeadline: 'Premium Cannabis Delivered Across Canada',
  contactEmail: 'contact@localkushdealer.ca',
  contactPhone: '+1 (800) 420-5555'
};

const PRICE_MULTIPLIER = 1.15;

// --- DATA HELPERS ---
const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const createVariants = (prices: number[]) => {
    const weights = ["Ounce", "Quarter Pound", "Half Pound", "Pound"];
    return prices.map((p, i) => ({ 
        weight: weights[i] || `Unit ${i+1}`, 
        price: Number((p * PRICE_MULTIPLIER).toFixed(2)) 
    }));
};

const determineType = (name: string, category: string = ''): string => {
    const n = name.toLowerCase();
    const c = category.toLowerCase();
    if (c.includes('indica') || n.includes('indica') || n.includes('death') || n.includes('bubba') || n.includes('pink')) return StrainType.INDICA;
    if (c.includes('sativa') || n.includes('sativa') || n.includes('diesel') || n.includes('haze') || n.includes('poison')) return StrainType.SATIVA;
    if (c.includes('cbd') || n.includes('cbd')) return StrainType.CBD;
    return StrainType.HYBRID;
};

// --- COMPACT DATA SOURCES ---

// Format: [Name, Image, Category, [PriceOunce, PriceQP, PriceHP, PriceLb]]
const HYBRIDS_DB = [
  ["Alaskan Thunder Fuck", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Astro-pink-strain-500x500.jpg", "Hybrid", [22, 62.5, 125, 250]],
  ["Alien Cookies", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Alien-cookies-strain-500x500.jpg", "Hybrid", [65, 193.75, 387.5, 775]],
  ["Banana Punch AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Banana-punch-craft-strain-500x500.jpg", "Hybrid", [85, 243.75, 487.5, 975]],
  ["Black Widow", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Black-widow-strain-500x500.jpg", "Hybrid", [55, 175, 350, 700]],
  ["Blue Hawaiian AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Blue-hawaiian-craft-strain-500x500.jpg", "Hybrid", [85, 243.75, 487.5, 975]],
  ["Blueberry AK", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Blueberry-ak-strain-500x500.jpg", "Hybrid", [8, 6, 12, 24]],
  ["Bruce Banner", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Bruce-banner-strain-500x500.jpg", "Hybrid", [70, 212.5, 425, 850]],
  ["Butterscotch", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Butterscotch-strain-500x500.jpg", "Hybrid", [68, 206.25, 412.5, 825]],
  ["Big Drip", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Big-drip-strain-500x500.jpg", "Indica", [66, 200, 400, 800]],
  ["Cereal Milk", "https://www.bulkbuddy.co/wp-content/uploads/2025/11/Cereal-milk-strain-500x500.jpg", "Hybrid", [75, 225, 450, 900]],
  ["Dream Wedding", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Dream-wedding-strain-500x500.jpg", "Hybrid", [60, 181.25, 362.5, 725]],
  ["Fish Scale AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fish-scale-craft-strain-500x500.jpg", "Hybrid", [88, 256.25, 512.5, 1025]],
  ["Fortune Cookies", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Fortune-cookies-strain-500x500.jpg", "Hybrid", [66, 200, 400, 800]],
  ["Starburst", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Star-brust-strain-500x500.jpg", "Hybrid", [55, 175, 350, 700]],
  ["Gelato #33", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Gelato33-strain-500x500.jpg", "Hybrid", [66, 200, 400, 800]],
  ["Girl Scout Cookies", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Girl-scout-cookies-strain-500x500.jpg", "Hybrid", [15, 20.25, 40.5, 81]],
  ["God’s Green Crack", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Gods-green-crack-strain-500x500.jpg", "Hybrid", [72, 218.75, 437.5, 875]],
  ["Grape Ape AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-ape-craft-strain-500x500.jpg", "Hybrid", [82, 250, 500, 1000]],
  ["Grape Cake AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-cake-craft-strain-1-500x500.jpg", "Hybrid", [88, 256.25, 512.5, 1025]],
  ["Kombucha AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Kombucha-craft-strain-1-500x500.jpg", "Hybrid", [82, 243.75, 487.5, 975]],
  ["MAC 1", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Mac-1-strain-500x500.jpg", "Hybrid", [60, 181.25, 362.5, 725]],
  ["Mac 10", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/mac-10-strain-500x500.jpg", "Hybrid", [12, 11.25, 22.5, 45]],
  ["MACFlurry AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Macflurry-craft-strain-500x500.jpg", "Hybrid", [82, 243.75, 487.5, 975]],
  ["Miracle Alien Cookies AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Miracle-alien-cookies-craft-strain-500x500.jpg", "Hybrid", [82, 243.75, 487.5, 975]],
  ["OMFG", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Omfg-strain-500x500.jpg", "Hybrid", [72, 218.75, 437.5, 875]],
  ["Peachy Mack", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Peachy-Mack-strain-500x500.jpg", "Hybrid", [66, 200, 400, 800]],
  ["Fancy Funk AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fancy-funk-craft-strain-500x500.jpg", "Hybrid", [82, 243.75, 487.5, 975]],
  ["Purple Space Cookies AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purpl-space-cookies-craft-strain-500x500.jpg", "Hybrid", [12, 16.75, 33.5, 67]],
  ["Sugar Cookie", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Sugar-cookies-strain-500x500.jpg", "Hybrid", [70, 212.5, 425, 850]],
  ["Purple Blizzard AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purple-blizzard-c-strain-500x500.jpg", "Hybrid", [82, 250, 500, 1000]],
  ["Temptation AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Temptation-craft-strain-500x500.jpg", "Hybrid", [82, 243.75, 487.5, 975]],
  ["Trophy Wife", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Trophy-wife-strain-500x500.jpg", "Hybrid", [66, 200, 400, 800]],
  ["Tropicana Jet Fuel", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Tropicana-jet-fuel-strain-500x500.jpg", "Hybrid", [66, 200, 400, 800]],
  ["White Diamond", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/White-diamond-strain-1-500x500.jpg", "Hybrid", [32, 104.5, 209, 418]],
  ["Rainy Lady", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Rainy-lady-strain-500x500.jpg", "Hybrid", [66, 200, 400, 800]],
  ["Unicorn Poop", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Unicorn-poop-strain-500x500.jpg", "Hybrid", [70, 212.5, 425, 850]]
];

const CRAFT_FLOWERS_DB = [
  ["Punch Funk AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Punch-funk-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🍆🍆\n: Berry / Citrus / Earthy / Fruity / Grape / Nutty / Pineapple / Sweet / Tropical\n: Anxiety / Depression / Muscle Spasms / Nausea / Pain / Stress\n: 24 - 31+% : >1%\n: Dec 31, 2025"],
  ["Banana Punch AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Banana-punch-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Bits of 🪻\n: Berry / Earthy / Fruity / Herbal / Sour / Sweet\n: Anxiety / Appetite Loss / Depression / Insomnia / Stress\n: 24 - 31 : >1%\n: Jan 1, 2026"],
  ["Black Gas AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Black-Gas-Craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure - Bits of 👿\n: Diesel / Earthy / Fuel / Floral / Gassy / Pungent / Lemon / Sweet\n: ADD / Anxiety / Depression / Headaches / Inflammation / Pain / PTSD / Stress\n: 24 - 31+% : >1%\n: Jan 16, 2026"],
  ["Blue Hawaiian AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Blue-hawaiian-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure - Bits of 🔮\n: Blueberry / Earthy / Fruity / Pineapple / Spicy / Sweet\n: Appetite / Headache / Insomnia / Nausea / Migraines / Pain / PMS / Stress\n: 24 - 31% : >1%\n: Dec 20, 2025"],
  ["Bombsicle AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Bombsicle-craft-strain-500x500.jpg", 580, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Hints of 🍇\n: Berry / Cherry / Cheese / Fruity / Sugary / Strawberry / Sweet\n: ADD / Depression / Headaches / Insomnia / Migraines / Pain / Stress\n: 26 - 33%+ : >1%\n: Dec 19, 2025"],
  ["Federal Reserve AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Federal-reserve-craft-strain-500x500.jpg", 1050, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Hints of 💜💜\n: Chestnut / Dank / Diesel / Earthy / Fuel / Menthol / Pine / Skunk / Sweet\n: Appetite / Anxiety / Depression / Insomnia / Mood Swings / Pain / Stress\n: 24 - 31% : >1%\n: July 19, 2025"],
  ["Fish Scale AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fish-scale-craft-strain-500x500.jpg", 1025, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - Bits of \n: Earthy / Floral / Herbal / Pepper / Pungent / Spicy / Sweet\n: ADD / Appetite / Anxiety / Depression / Insomnia / Pain / Stress\n: 25 - 32% : >1%\n: Dec 19, 2025"],
  ["Permanent Marker AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Permnent-marker-craft-strain-500x500.jpg", 975, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - Bits of 💟\n: Candy / Citrus / Diesel / Floral / Fruity / Gas / Sour / Sweet\n: Cramps / Depression / Fatigue / Pain / PMS / PTSD / Stress\n: 24 - 31+% : >1%\n: Dec 12, 2025"],
  ["Grape Ape AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-ape-craft-strain-500x500.jpg", 1000, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🫀\n: Berry / Earth / Floral / Fruity / Grape / Spicy / Sweet\n: ADD / Anxiety / Cramps / Depression / Muscle Spasms / Pain / Stress\n: 25 - 31+% : >1%\n: Dec 31, 2025"],
  ["Grape Cake AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-cake-craft-strain-1-500x500.jpg", 1025, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - ♣️\n: Berry / Cherry / Fruity / Grape / Spicy / Sweet\n: ADD / Appetite / Depression / Muscle Spasms / Nausea / Pain / Stress\n: 24 - 32+% : >1%\n: Dec 31, 2025"],
  ["Hectane AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Hectane-craft-strain-500x500.jpg", 975, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - Hints of 👿👿\n: Candy / Citrus / Diesel / Earthy / Sour / Sugar / Sweet / Spicy\n: ADD / Appetite / Anxiety / Depression / Insomnia / Pain / Stress\n: 24 - 31%+ : >1%\n: Dec 12, 2025"],
  ["High Society AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/High-society-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Bits of 🪻🪻\n: Creamy / Diesel / Fruity / Earthy / Herbal / Pine / Pungent / Skunk / Sweet\n: ADD / Depression / Headache / Nausea / Pain / PTSD / Stress\n: 24 - 31+ : >1%\n: Dec 11, 2025"],
  ["Kombucha AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Kombucha-craft-strain-1-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🫟\n: Berry / Citrus / Diesel / Earthy / Fruity / Grape / Pine / Pungent\n: ADD / Anxiety / Depression / Headaches / Inflammation / Pain / PTSD / Stress\n: 24 - 31% : >1%\n: Dec 20, 2025"],
  ["MACFlurry AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Macflurry-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Bits of 🫐\n: Citrus / Creamy / Earthy / Fruity / Pungent / Sour / Sweet / Vanilla\n: Anxiety / Appetite / Depression / Insomnia / Pain / Stress\n: 24 - 31+% : >1%\n: Dec 12, 2025"],
  ["Mandarin Cookies AAAA+ Sativa Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Mandarin-cookies-craft-strain-1-500x500.jpg", 1025, "Small - Medium - Large\n: Semi-Dense & Perfect Cure\n: Citrus / Diesel / Earthy / Herbal / Nutty / Orange / Sweet / Sour\n: ADD / Anxiety / Depression / Fatigue / Headaches / Pain / Stress\n: 25 - 31+ : >1%\n: Dec 31, 2025"],
  ["Miracle Alien Cookies AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Miracle-alien-cookies-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Bits of 👾👾\n: Dank / Diesel / Earthy / Floral / Pungent / Orange / Sour / Sweet / Spicy\n: Anxiety / Appetite / Depression / Fatigue / Headache / Pain / PTSD / Stress\n: 24 - 31 : >1%\n: Dec 12, 2025"],
  ["Peyote Breath AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Peyote-breath-craft-strain-500x500.jpg", 1000, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 👾👾\n: Citrus / Coffee / Earthy / Guava / Sour / Tropical / Vanilla\n: ADD / Anxiety / Depression / Headaches / Inflammation / Pain / PTSD / Stress\n: 25 - 31% : >1%\n: Dec 17, 2025"],
  ["Pink Banner AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Pink-banner-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure- Hints of 🫐\n: Bubble gum / Citrus / Diesel / Earthy / Floral / Lemon / Pine / Pungent / Woody\n: Appetite / Anxiety / Depression / Insomnia / Nausea / Pain / Stress\n: 24 - 31+% : >1%\n: Dec 20, 2025"],
  ["Pink Cookies AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Pink-cookies-craft-strain-500x500.jpg", 1000, "Small - Medium - Large\n: Semi-Dense & Perfect Cure\n: Berry / Buttery / Cream / Diesel / Herbal / Earthy / Peppery / Sweet / Vanilla\n: ADD / Depression / Fatigue / Headache / Insomnia / Nausea / Pain / PTSD\n: 25 - 32+ : >1%\n: Dec 31, 2025"],
  ["Pink Kush AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Pink-kush-craft-strain-500x500.jpg", 62, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Hints of 🫐\n: Berry / Citrus / Diesel / Earthy / Floral / Pine / Pungent / Sweet / Woody\n: ADD / Anxiety / Depression / Headaches / Inflammation / Pain / PTSD / Stress\n: 25 - 32+% : >1%\n: Dec 17, 2025"],
  ["Pink Pussy AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Pink-pussy-craft-strain-1-500x500.jpg", 1000, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Hints of 🍇🍇\n: Berry / Diesel / Earthy / Floral / Gas / Pungent / Sweet\n: ADD / Depression / Fatigue / Headache / Nausea / Pain / PTSD / Stress\n: 25 - 31+ : >1%\n: Dec 31, 2025"],
  ["Fancy Funk AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fancy-funk-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Bits of 👾👾\n: Citrus / Dank / Earthy / Mango / Pungent / Skunk / Sour / Tropical\n: ADD / Appetite / Depression / Headaches / Migraines / Nausea / Pain / Stress\n: 24 - 31+ : >1%\n: Dec 12, 2025"],
  ["Platinum Death Bubba AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Platinum-death-bubba-craft-strain-500x500.jpg", 1000, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure - Hints of 💣\n: Diesel / Earthy / Gassy / Herbal / Piney / Pungent\n: ADD / Appetite / Depression / Insomnia / Migraines / Pain / PMS / PTSD / Stress\n: 25 - 32% : >1%\n: Jan 16, 2026"],
  ["Purple Banana Breath AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purple-banana-breath-c-strain-500x500.jpg", 1025, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure - 🫐🫐\n: Banana / Berry / Dank / Diesel / Earthy / Pine / Pungent / Skunk / Sweet\n: Anxiety / Appetite / Depression / Insomnia / Pain / Stress\n: 25 - 31+% : >1%\n: Dec 3, 2025"],
  ["Purple Dank Breath AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Purple-dark-breath-craft-strain-500x500.jpg", 288, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🇨🇦\n: Berry / Candy / Citrus / Fruity / Grapefruit / Herbal / Sour / Sweet / Tropical\n: Anxiety / Bipolar Disorder / Depression / Insomnia / Pain / Stress\n: 25 - 33 : >1%\n: Jan 8, 2026"],
  ["Purple Queen AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Purple-queen-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🍇\n: Citrus / Earthy / Lemon / Pine / Sour / Woody\n: Appetite / Anxiety / Depression / Insomnia / Nausea / Stress\n: 24 - 31% : >1%\n: Jan 16, 2026"],
  ["Purple Space Cookies AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purpl-space-cookies-craft-strain-500x500.jpg", 67, "Small - Medium - Large\n: Semi-Dense & Perfect Cure/Semi-Sticky - ♣️\n: Berry / Candy / Earthy / Fruity / Grape / Herbal / Nutty / Spicy / Sweet\n: ADD / Appetite / Depression / Insomnia / Mood Swings / Pain / Stress\n: 25 - 33+% : >1%\n: Dec 4, 2025"],
  ["Quadzilla AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/11/Quadzilla-craft-strain-500x500.jpg", 303, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - Bits of 💣\n: Creamy / Diesel / Earthy / Fruity / Fuel / Nutty / Sweet\n: ADD / Appetite / Depression / Insomnia / Inflammation / Nausea / Pain / Stress\n: 25 - 32% : >1%\n: Nov 28, 2025"],
  ["Rosé Pink No. 6 AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/rose-pink-no-6-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure - Hints of 🫐\n: Citrus / Diesel / Earthy / Floral / Nutty / Strawberry / Spicy\n: Anxiety / Appetite / Depression / Insomnia / Pain / Stress\n: 24 - 31+% : >1%\n: Dec 12, 2025"],
  ["Super Pink Goo AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Super-pink-goo-C-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Fluffy & Perfect Cure - Bits of 👾\n: Berry / Citrus / Diesel / Earthy / Lemon / Pine / Woody\n: ADD / Anxiety / Depression / Headaches / Inflammation / Pain / PTSD / Stress\n: 25 - 31+% : >1%\n: Jan 9, 2025"],
  ["Purple Blizzard AAAA+ Hybrid Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purple-blizzard-c-strain-500x500.jpg", 1000, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - 🍇\n: Candy / Chocolate / Creamy / Diesel / Earthy / Grape / Herbal / Sweet / Vanilla\n: ADD / Appetite / Anxiety / Depression / Insomnia / Nausea / Pain / Stress\n: 25 - 31+% : >1%\n: Dec 10, 2025"],
  ["Super Jet Fuel AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Super-jet-fuel-craft-strain-500x500.jpg", 1000, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - 🪻🪻\n: Citrus / Dank / Diesel / Earth / Floral / Fruity / Pungent / Sour / Sweet / Spicy\n: ADD / Appetite / Anxiety / Depression / Insomnia / Pain / Stress\n: 25 - 31% : >1%\n: Dec 11, 2025"],
  ["Temptation AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Temptation-craft-strain-500x500.jpg", 975, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - Bits of 👾👾\n: Citrus / Creamy / Diesel / Earthy / Nutty / Pungent / Sweet / Woody\n: ADD / Appetite / Anxiety / Depression / Insomnia / Pain / Stress\n: 24 - 31% : >1%\n: Dec 12, 2025"],
  ["The Ooze AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/The-ooze-craft-strain-500x500.jpg", 975, "SmallMedium - Large\n: Semi-Dense & Perfect Cure - 👾👾\n: Apple / Berry / Dank / Diesel / Earth / Fruity / Herbal / Peppery / Pungent / Spicy / Sweet\n: ADD / Appetite / Anxiety / Depression / Insomnia / Pain / Stress\n: 24 - 31+% : >1%\n: Jan 7, 2026"],
  ["Trunk Funks AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Trunk-funk-craft-strain-500x500.jpg", 975, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🍇\n: Earthy / Herbal / Nutty / Pine / Spicy / Sweet / Woody\n: ADD / Anxiety / Depression / Insomnia / Pain / Stress\n: 24 - 31+% : >1%\n: Dec 17, 2025"],
  ["Tuna Kush AAAA+ Indica Craft", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Tuna-kush-craft-strain-500x500.jpg", 127, "Small - Medium - Large\n: Semi-Dense & Perfect Cure - 🛹\n: Citrus / Dank / Diesel / Earthy / Kush / Pungent / Sweet / Spicy\n: Anxiety / Appetite / Depression / Insomnia / Inflammation / Pain / Stress\n: 26 - 33+% : >1%\n: Dec 12, 2025"]
];

const INDICA_DB = [
  ["Death Bubba", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Death-Bubba-strain-500x500.jpg", "Death Bubba is an indica dominant hybrid (70% indica/30% sativa).", [99, 295]],
  ["Pink Kush", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Pink-kush-strain-500x500.jpg", "Pink Kush is an indica-dominant hybrid with powerful body-focused effects.", [105, 310]],
  ["Purple Kush", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Purple-kush-strain-500x500.jpg", "Purple Kush is a pure indica strain that emerged from the Oakland area.", [95, 280]],
  ["Tuna Kush", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Tuna-kush-strain-500x500.jpg", "Tuna Kush is a BC legend known for its very high potency.", [110, 320]],
  ["Bubba Kush", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Bubba-kush-strain-500x500.jpg", "Bubba Kush is an indica strain notorious for heavy tranquilizing effects.", [90, 270]]
];

const MIXED_DB = [
  ["Mike Tyson", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Mike-tyson-strain-500x500.jpg", "Indica", "Named after the heavyweight champion.", [120]],
  ["Green Crack", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Green-crack-strain-500x500.jpg", "Sativa", "Pure cannabis energy and focus.", [100]],
  ["Blue Dream", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Blue-dream-strain-500x500.jpg", "Hybrid", "Legendary West Coast strain.", [110]]
];

const CRAFT_DB = [
  ["Wedding Cake AAAA+", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Wedding-cake-craft-strain-500x500.jpg", "Hybrid", "Top shelf Wedding Cake.", [180]],
  ["Godfather OG AAAA+", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Godfather-og-craft-strain-500x500.jpg", "Indica", "The Don of all OG strains.", [190]],
  ["Sour Diesel AAAA+", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Sour-diesel-craft-strain-500x500.jpg", "Sativa", "Fast-acting energizing strain.", [185]]
];

const SHAKE_DB = [
  ["Watermelon Kush Kief", "https://www.bulkbuddy.co/wp-content/uploads/2023/04/Watrmelon-kief-500x500.jpg", "Shake n Trim", "Potent Watermelon Kush kief.", [37.5, 150, 300, 600]],
  ["$55/oz *Promo* Mystery AA-AAAA Weed Ounce", "https://www.bulkbuddy.co/wp-content/uploads/2021/05/mystery-500x500.gif", "Shake n Trim", "Mystery ounce mix.", [55]],
  ["$39/oz *PROMO* Mixed Strain (POPCORN)", "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg", "Shake n Trim", "Mixed strain popcorn buds.", [39]],
  ["Chanel Hash", "https://www.bulkbuddy.co/wp-content/uploads/2023/12/buy-chanel-hash-wholesale-500x500.jpg", "Shake n Trim", "Smooth and spicy Chanel Hash.", [11.81, 47.25, 94.5, 189]]
];

// Changed from array of arrays to array of objects to support custom descriptions
const REQUESTED_SHAKE_DB = [
  { name: "Premium Distillate THC Disposable Vape Pens | 2ML", img: "https://www.bulkbuddy.co/wp-content/uploads/2025/06/sohigh-disposible-2ml-sativa-cover-500x500.jpeg", price: 40, desc: "Premium quality distillate pen." },
  { name: "Space Balls Chewies | 500mg", img: "https://www.bulkbuddy.co/wp-content/uploads/2021/02/WhatsApp-Image-2021-02-02-at-11.31.11-PM-500x500.jpeg", price: 19.99, desc: "Potent 500mg chewies for a cosmic journey." },
  { name: "Melon Puff Pink Rolling Papers 1 1/4", img: "https://www.bulkbuddy.co/wp-content/uploads/2024/04/Melon-Puff-500x500.jpg", price: 25, desc: "Slow burning pink papers with a hint of melon." },
  { name: "Premium Distillate THC Vape Carts | White Tips", img: "https://www.bulkbuddy.co/wp-content/uploads/2021/01/buy-no-name-vape-1-500x500.jpg", price: 30, desc: "Universal 510 cartridges with high potency distillate." },
  { name: "Aurora Milk Chocolate | 500mg", img: "https://www.bulkbuddy.co/wp-content/uploads/2021/12/buy-keo-chocolate-aurora-milk-chocolate-copy-500x500.jpg", price: 26, desc: "Creamy milk chocolate with 500mg THC." },
  { name: "Strawberry Shortcake White Chocolate | 500mg", img: "https://www.bulkbuddy.co/wp-content/uploads/2021/12/buy-keo-chocolate-strawberry-shortcake-white-chocolate-copy-1-500x500.jpg", price: 26, desc: "White chocolate infused with strawberry essence." },
  { 
    name: "Green Tea Crisp Chocolate | 500 mg", 
    img: "https://www.bulkbuddy.co/wp-content/uploads/2021/12/buy-keo-chocolate-green-tea-crisp-copy-1-500x500.jpg", 
    price: 25, 
    desc: "Wholesale Green Tea Crisp Chocolate | 500mg\n\nExperience a sophisticated fusion of flavor with our Green Tea Crisp Chocolate. The subtle, earthy notes of matcha green tea are perfectly balanced by the sweetness of white chocolate and the satisfying crunch of crisp rice. Infused with 500mg of premium THC, this bar offers a zen-like euphoria that relaxes the body while stimulating the mind. A unique, gourmet edible for those with refined palates.\n\n**Wholesale Green Tea Crisp Chocolate | 500mg**\n\n• Potency: 500mg THC\n• Flavor: Matcha Green Tea & Crisp\n• Texture: Creamy & Crunchy\n• Dosage: 15 Squares per Bar\n\nStand out from the crowd by offering unique flavor profiles. Our wholesale bulk options allow you to diversify your edible menu with high-margin, artisan-quality products that keep customers coming back for more.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey." 
  }
];

const AAA_DB = [
  ["Afghani Kush (AAA++)", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Afghani-kush-strain-1-500x500.jpg", "AAA Weed", "Legendary heavy-indica.", [24, 96, 192, 384]],
  ["Grape Soda (AAA+)", "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-soda-strain-500x500.jpg", "AAA Weed", "High-potency selection.", [56.25, 225, 450, 900]],
  ["White Truffle (AAA++)", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/White-truffle-strain-500x500.jpg", "AAA Weed", "Exotic AAA++ variety.", [45.31, 181.25, 362.5, 725]],
  ["Candyland (AAA++)", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Candy-Land-strain-500x500.jpg", "AAA Weed", "Delightful sativa-leaning hybrid.", [46.88, 187.5, 375, 750]],
  ["Durban Poison (AAA+)", "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Durban-poison-strain-500x500.jpg", "AAA Weed", "World-renowned pure sativa.", [23.56, 94.25, 188.5, 377]]
];

const AAAA_DB = [
  ["Death Space Cake (AAAA)", "https://www.bulkbuddy.co/wp-content/uploads/2025/11/Death-space-cake-strain-500x500.jpg", "Gassy, creamy indica powerhouse.", [95, 260, 475, 850]],
  ["Pink Gas (AAAA)", "https://www.bulkbuddy.co/wp-content/uploads/2025/11/Pink-gas-strain-500x500.jpg", "Intense fuel aroma.", [98, 270, 495, 895]],
  ["Super Island Skunk (AAAA)", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Super-island-skunk-strain-500x500.jpg", "Tropical skunk notes.", [90, 245, 450, 825]],
  ["Ice Cream Cake (AAAA)", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Ice-cream-cake-strain-500x500.jpg", "Sweet, doughy profile.", [95, 260, 475, 850]]
];

const CANDY_DB = [
  ["Keo’Pops Lollipops | 40mg THC | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2024/03/keo-3-lollipops-design-2-edited-500x500.jpg", 5],
  ["Apple & Watermelon Puzzle Gummies | 240mg", "https://www.bulkbuddy.co/wp-content/uploads/2020/09/watermelon1-scaled-500x500.jpg", 15],
  ["Apple Jelly Bomb | Sativa | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/apple-sativa-jelly-bomb-twisted-extracts-500x500.jpg", 12],
  ["Black Cherry Indica ZzZ Bomb | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/black-cherry-indica-cannabis-edibles-500x500.jpg", 12],
  ["Cara Melts | Indica | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/cara-melts-indica-caramel-500x500.jpg", 13],
  ["Cara Melts | Sativa | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/TwistedCaraSativa-1-500x500.jpg", 13],
  ["Cherry Jelly Bomb | Sativa | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/cherry-sativa-twisted-extracts-500x500.jpg", 12],
  ["Fruit Punch Indica ZzZ Bomb | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2022/03/fruit-punch-jelly-bomb-thc--500x500.jpeg", 12],
  ["Mango and Blue Raspberry Puzzle Gummies | 240mg", "https://www.bulkbuddy.co/wp-content/uploads/2020/09/WhatsApp-Image-2020-09-22-at-1.55.18-PM-1-500x500.jpeg", 15],
  ["Mango Jelly Bomb | Sativa | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/mango-sativa-twisted-cannabis-edible-500x500.jpg", 12],
  ["Orange Jelly Bomb | Sativa | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/orange-jelly-bomb-sativa-twisted-500x500.jpg", 12],
  ["Peach & Grape Puzzle Gummies | 240mg", "https://www.bulkbuddy.co/wp-content/uploads/2020/09/WhatsApp-Image-2020-09-22-at-1.55.18-PM-2-500x500.jpeg", 15],
  ["Cherry Fruit Gummies | Super Strength | Sativa | 800mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2024/05/HighDoseMaster800Sativa-500x500.jpg", 40],
  ["Raspberry Fruit Gummies | Super Strength | Indica | 800mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2024/05/HighDoseMaster800-1024x948-1-500x500.jpg", 40],
  ["Raspberry ZzZ Bomb | Indica | 80mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/raspberry-indica-zzzbomb-twisted-500x500.jpg", 12],
  ["Sativa Jelly Bites | Fruit Punch Mix | 100mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2024/05/JellyBite_100mg_Sativa-500x500.jpeg", 15],
  ["Sour Raspberry Fruit Gummies | Indica | 200mg THC", "https://www.bulkbuddy.co/wp-content/uploads/2024/05/sour-raspberry-gummies-200mg-thc-500x500.jpg", 20],
  ["Space Balls Chewies | 500mg", "https://www.bulkbuddy.co/wp-content/uploads/2021/02/WhatsApp-Image-2021-02-02-at-11.31.11-PM-500x500.jpeg", 35],
  ["Strawberry and Lemonade Puzzle Gummies | 240mg", "https://www.bulkbuddy.co/wp-content/uploads/2020/09/WhatsApp-Image-2020-09-22-at-1.55.18-PM-3-500x500.jpeg", 15]
];

const CBD_DB = [
  ["Almond Crunch Bar Chocolate | 500mg CBD | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Almond-crunch-chocolate-bar-500x500.jpg", 22, "Rich white chocolate blended and topped with ground almonds and calming CBD—perfectly crafted for a moment of indulgence and inner balance."],
  ["CBD Infused Lip Balm | 5mg CBD | Lumi Wellness", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/IMG_5606-500x500.jpg", 5, "Hydrate and calm your lips with our all-natural CBD Lip Balm, packed with nourishing botanicals and 20mg of soothing CBD for everyday relief and softness."],
  ["Choc’lit Crunch Bar Chocolate | 500mg CBD | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/KEO-CBD-CHOCOLATE-all-500x500.jpg", 22, "Crispy rice meets smooth chocolate and soothing CBD for a nostalgic crunch with a calming twist."],
  ["Cookies ’N’ Crème Chocolate | 500mg CBD | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Cookies-n-cream-chocolate-bars-1-500x500.jpg", 22, "Creamy white chocolate, crunchy cookie bits, and soothing CBD come together in one irresistible bar—your sweet escape, anytime you need to unwind."],
  ["Fruity Pebbles White Chocolate | 500mg CBD | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Fruity-pebbles-chocolate-bar-500x500.jpg", 22, "Creamy white chocolate packed with crunchy Fruity Pebbles and infused with calming CBD—for a playful bite that soothes and delights."],
  ["CBD Oil Tincture | 5000mg | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2023/07/unflavored-bottle-scaled-500x500.jpg", 120, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["1:1 Black Cherry ZzZ Bomb Indica | 1:1 40MG | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/black-cherry-thc-cbd-1-1-twisted-500x500.jpg", 12, "Relax, unwind and sleep easy. 1:1 Zzz Bombs combine the best of both worlds; an indica-derived THC to help you feel relaxed and sedated while maximizing the pain-relieving and anti-anxiety therapeutic benefits of CBD."],
  ["1:1 Cara Melts | Indica | 40mg CBD:THC | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2020/04/TwistedCaraIndica1to1-500x500.jpg", 13, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["1:1 Cara Melts | Sativa | 40mg CBD:THC | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2020/04/TwistedCaraSativa1to1-500x500.jpg", 13, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["1:1 Halley’s Comet Grape Jelly Bomb | Sativa | 1:1 40MG | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/TwistedExtractsGrapeHalleysNEW-500x500.jpg", 14, "Not the fiery space ball, but our newest full spectrum CBD edible. These gummies pack a powerful punch so make sure you start low and go slow."],
  ["1:1 Halley’s Comet Watermelon Jelly Bomb | Sativa | 1:1 40MG | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/TwistedExtractsWatermelonHalleysNEW-500x500.jpg", 14, "Not the fiery space ball, but our newest full spectrum CBD edible. These gummies pack a powerful punch so make sure you start low and go slow."],
  ["1:1 Mango Jelly Bomb | Sativa | 1:1 40MG | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/1-1-mango-sativa-jelly-twisted-500x500.jpg", 12, "Cannabinoids are better together - like Tuesdays and tacos. Our Sativa 1:1 Jelly Bombs help you maximize the benefits of THC and CBD."],
  ["1:1 Orange Jelly Bomb | Sativa | 1:1 40MG | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/1-1-Orange-sativa-jelly-twisted-500x500.jpg", 12, "Cannabinoids are better together - like Tuesdays and tacos. Our Sativa 1:1 Jelly Bombs help you maximize the benefits of THC and CBD."],
  ["1:1 THC:CBD Tincture Drops | Indica | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2020/10/buy-cbd-thc-2000mg-tincture-500x500.jpg", 60, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["1:1 Tincture Drops Orange | Sativa | 600mg CBD & 600mg THC | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2024/05/TE-EXTRASTRENGTH-1-1-SATIVA-500x500.jpeg", 90, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["3:1 Tincture Drops | Sativa | 225mg CBD & 75mg THC | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2020/04/TE_Drops_Sativa3to1combo-500x500.jpg", 50, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["30 CBD Oil Tincture Drops | 900mg CBD | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2020/01/TE_Drops_CBD30combo-500x500.jpg", 90, "provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["99% CBD Isolate Powder", "https://www.bulkbuddy.co/wp-content/uploads/2019/10/180e6-cbd2bpowder3-copy.jpg", 8, "CBD isolate is cannabidiol in its rawest possible form testing at nearly 100% pure. CBD isolate crystals are a fine white powder that exclusively contains the CBD Cannabidiol compound."],
  ["Salted Cara Melts | 300mg CBD | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2024/06/SALTEDCaramelts_CBD-500x500.jpg", 30, "provide a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["CBD Oil Tinctures | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2020/10/buy-cbd-2000mg-tincture-500x500.jpg", 50, "which provides a consistent and reliable delivery system for the ingestion of Cannabis."],
  ["Hawaiian Island & Blue Raspberry Puzzle CBD Gummies | 500mg | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2022/07/bluekeo-500x500.jpeg", 14, "will have you medicated and feeling like everything is fitting"],
  ["Lychee & Kiwi Puzzle CBD Gummies | 240mg | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2020/12/Keo-kiwifruit-lychees-edibles-scaled-500x500.jpg", 15, "will have you medicated and feeling like everything is fitting"],
  ["Peach Jelly Bomb | 80mg CBD | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/peach-cbd-jelly-twisted-extracts-500x500.jpg", 13, "Serenity now! Our CBD gummies at bulk buddy won’t make you feel ‘high’, but they’re great for things like helping ease anxiety, reducing pain."],
  ["Pineapple Jelly Bomb | 80mg CBD | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2019/11/pineapple-cbd-jelly-twisted-extracts-500x500.jpg", 13, "Serenity now! Our CBD gummies at bulk buddy won’t make you feel ‘high’, but they’re great for things like helping ease anxiety, reducing pain."],
  ["Sour Lemon | CBD | 160mg CBD | Twisted Singles", "https://www.bulkbuddy.co/wp-content/uploads/2024/05/Twisted-Singles-Sour-Lemon-1-500x500.jpeg", 16, "These delicious gummies are infused with CBD. They are great to take for relaxation and relief without feeling ‘high’."],
  ["Strawberry Daze & Peach Mango Puzzle CBD Gummies | 500mg | Keo Edibles", "https://www.bulkbuddy.co/wp-content/uploads/2022/07/strawkeo-500x500.jpeg", 14, "will have you medicated and feeling like everything is fitting"],
  ["Strawberry Jelly Bomb | 80mg CBD | Twisted Extracts", "https://www.bulkbuddy.co/wp-content/uploads/2021/03/TE_Strawberry_Composite_Update-500x500.jpg", 13, "provides a consistent and reliable delivery system for the ingestion of Cannabis. Smiling more, fewer rage moments."]
];

const HASH_DB = [
  {
    "name": "Blueberry Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/08/Blueberry-hash-500x500.jpg",
    "desc": "Brown, Soft-Medium. Natural Terps added. Quality differs with new batches.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "842" }, { "w": "1/2 LB", "p": "463" }, { "w": "1/4 LB", "p": "253" }, { "w": "Sample", "p": "7" }
    ]
  },
  {
    "name": "Playboy Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/04/Screenshot_2-1.png",
    "desc": "Black-Brown, Medium Soft. High-quality wholesale hash.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "840" }, { "w": "1/2 LB", "p": "462" }, { "w": "1/4 LB", "p": "252" }, { "w": "Sample", "p": "120" }
    ]
  },
  {
    "name": "Pineapple Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/06/Pineapple-hash-wholesale-500x500.jpg",
    "desc": "Medium Brown - Dark Brown. Medium texture, very sticky.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "796" }, { "w": "1/2 LB", "p": "438" }, { "w": "1/4 LB", "p": "239" }, { "w": "Sample", "p": "33" }
    ]
  },
  {
    "name": "Rockstar Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/05/Rockstar-Hash-1-500x500.jpg",
    "desc": "Medium-Dark Brown. Reliable Rockstar quality.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "774" }, { "w": "1/2 LB", "p": "425" }, { "w": "1/4 LB", "p": "232" }, { "w": "Sample", "p": "60" }
    ]
  },
  {
    "name": "Peaches and Cream Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/06/Peaches-n-cream-hash-500x500.jpg",
    "desc": "Soft-Medium. Natural Terpenes added for flavor profile.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "758" }, { "w": "1/2 LB", "p": "417" }, { "w": "1/4 LB", "p": "227" }, { "w": "Sample", "p": "6" }
    ]
  },
  {
    "name": "Nepalese Camel Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/12/Nepalese-camel-hash-wholesale-500x500.jpg",
    "desc": "Light-Medium Brown. Imported Nepalese style.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "671" }, { "w": "1/2 LB", "p": "369" }, { "w": "1/4 LB", "p": "201" }
    ]
  },
  {
    "name": "Lady ZaZa Full Melt",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/07/Lady-ZaZa-Full-Melt-Hash-500x500.jpg",
    "desc": "Full Melt Quality. Medium-Light Brown. Soft texture.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "164" }, { "w": "1/2 LB", "p": "90" }, { "w": "1/4 LB", "p": "49" }, { "w": "Sample", "p": "18" }
    ]
  },
  {
    "name": "OMG Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/08/Premium-OMG-Hash-500x500.jpg",
    "desc": "Earthy/Herbal profile. Chocolate and Mint notes.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "152" }, { "w": "1/2 LB", "p": "84" }, { "w": "1/4 LB", "p": "46" }, { "w": "Sample", "p": "16" }
    ]
  },
  {
    "name": "Zig Zag Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/01/zig-zag-hash-canada-bulk-500x500.png",
    "desc": "Classic Canadian Zig Zag. Medium Brown, Medium-Soft.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "107" }, { "w": "1/2 LB", "p": "59" }, { "w": "1/4 LB", "p": "32" }, { "w": "Sample", "p": "12" }
    ]
  },
  {
    "name": "Bentley Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2020/07/bentley-hash-bulk-500x500.jpg",
    "desc": "Dark Brownish. 25-35% THC content. Very soft.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "92" }, { "w": "1/2 LB", "p": "51" }, { "w": "1/4 LB", "p": "28" }, { "w": "Sample", "p": "10" }
    ]
  },
  {
    "name": "Sour Diesel Hash",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/01/Sour-diesel-hash-500x500.jpg",
    "desc": "Pungent Sour Diesel profile. Brown and Soft.",
    "category": "Hash",
    "variants": [
      { "w": "1 LB", "p": "57" }, { "w": "1/2 LB", "p": "31" }, { "w": "1/4 LB", "p": "17" }, { "w": "Sample", "p": "6" }
    ]
  }
];

const SHATTER_DB = [
  {
    "name": "Ace Killer OG Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Ace-killer-og-shatters-w-500x500.jpg",
    "desc": "Yellow, Perfectly Snaps. Notes of Mint, Pine, and Skunk. Potency: 77-80% THC.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "250" },
      { "w": "14 Grams", "p": "138" }
    ]
  },
  {
    "name": "Afghan Kush Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Afghan-kush-shatter-w-500x500.jpg",
    "desc": "Light-Yellow, Perfectly Snaps. Earthy, Herbal, and Kush profile. Potency: 77-82% THC.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "130" },
      { "w": "14 Grams", "p": "72" }
    ]
  },
  {
    "name": "Black Tuna Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Black-Tuna-shatter-w-500x500.jpg",
    "desc": "Yellow, Snaps Perfectly. Herbal and Skunk aroma. Great for Stress and Insomnia.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "70" },
      { "w": "14 Grams", "p": "39" }
    ]
  },
  {
    "name": "Blueberry Cobbler Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Blueberry-Cobbler-shatters-w-500x500.jpg",
    "desc": "Yellow, Perfectly Snaps. Berry and Fruity notes. Potency: 77-83% THC.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "130" },
      { "w": "14 Grams", "p": "72" }
    ]
  },
  {
    "name": "Fruity Pebbles Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fruity-pebbles-shatter-w-500x500.jpg",
    "desc": "Light Yellow, Snaps. Tropical and Berry flavor profile. High THC: 75-82%.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "250" },
      { "w": "14 Grams", "p": "138" }
    ]
  },
  {
    "name": "God’s Green Crack Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Gods-Green-Crack-shatter-w-500x500.jpg",
    "desc": "Yellow, Snaps. Earthy and Tropical. Ideal for Fatigue and Migraines.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "250" },
      { "w": "14 Grams", "p": "138" }
    ]
  },
  {
    "name": "Pink Muerte Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Pink-muerte-shatter-w-500x500.jpg",
    "desc": "Light-Yellow, Snaps. Candy, Vanilla, and Floral profile. Heavy relaxation.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "250" },
      { "w": "14 Grams", "p": "138" }
    ]
  },
  {
    "name": "Super Lemon Haze Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/super-lemon-haze-shatter-w-500x500.jpg",
    "desc": "Yellow, Snaps. Citrus and Zest flavor. Sativa-dominant effects.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "130" },
      { "w": "14 Grams", "p": "72" }
    ]
  },
  {
    "name": "Zombie Candy Shatter",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Zombie-Candy-shatter-w-500x500.jpg",
    "desc": "Yellow, Perfectly Snaps. Floral and Minty notes. 77-83% THC.",
    "category": "Shatter",
    "variants": [
      { "w": "Ounce", "p": "250" },
      { "w": "14 Grams", "p": "138" }
    ]
  }
];

const CAVIAR_DB = [
  {
    "name": "Rock Tuna Caviar",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/09/Rock-tuna-caviar-500x500.jpg",
    "desc": "Wholesale Rock Tuna Caviar | Lit Extracts\n\nExperience the pinnacle of potency with Rock Tuna Caviar by Lit Extracts. This premium concentrate combines the pungent, gas-heavy profile of Rock Tuna flower with high-grade cannabis oil and a generous coating of kief. The result is a slow-burning, intensely psychoactive product that delivers a heavy-hitting body stone. Ideal for experienced users seeking maximum relief and relaxation.\n\n**Wholesale Rock Tuna Caviar | Lit Extracts**\n\n• Texture: Dense & Resinous\n• Composition: Flower, Oil, Kief\n• Potency: Ultra-High THC\n• Profile: Pungent & Earthy\n\nStocking Caviar attracts the connoisseur demographic looking for top-shelf exclusives. Our wholesale pricing ensures you maintain healthy margins on this luxury item.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Caviar",
    "rating": 5.0,
    "variants": [
      { "w": "Ounce", "p": "320" },
      { "w": "14 Grams", "p": "176" }
    ]
  }
];

const ROLLING_PAPERS_DB = [
  {
    "name": "Raw Classic Cones - King Size (3 Pack)",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/12/Raw-cones-ks-500x500.jpg",
    "desc": "Wholesale Raw Classic Cones | King Size\n\nStreamline your session with authentic Raw Classic Cones. Crafted from unrefined, natural fibers, these pre-rolled cones offer a clean, even burn without any added chalk or dyes. The King Size format is perfect for packing generous amounts of flower, ensuring a hassle-free and consistent smoking experience every time.\n\n**Wholesale Raw Classic Cones | King Size**\n\n• Material: Unrefined Natural Paper\n• Size: King Size\n• Pack: 3 Cones per Unit\n• Feature: Pre-Rolled & Watermarked\n\nEssential for every dispensary, these cones are a high-volume add-on item. Buying in bulk ensures you never run out of this customer favorite.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Accessories",
    "variants": [
      { "w": "Single Pack", "p": "4.50" },
      { "w": "Box (32pk)", "p": "115.00" }
    ]
  },
  {
    "name": "Juicy Jay's Flavored Papers - 1 1/4",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/11/Juicy-jays-assorted-500x500.jpg",
    "desc": "Triple-dipped flavor system for a sweet smoking experience. Multiple flavors available.",
    "category": "Accessories",
    "variants": [
      { "w": "Single Pack", "p": "3.50" },
      { "w": "Full Box (24pk)", "p": "70.00" }
    ]
  },
  {
    "name": "Raw Classic Rolling Papers - 1 1/4",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/11/Raw-classic-114-500x500.jpg",
    "desc": "The gold standard of rolling papers. Natural, unbleached, and vegan-friendly.",
    "category": "Accessories",
    "variants": [
      { "w": "Single Pack", "p": "2.50" },
      { "w": "Full Box (24pk)", "p": "55.00" }
    ]
  },
  {
    "name": "Elements Rice Papers - King Size Slim",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/11/Elements-ks-slim-500x500.jpg",
    "desc": "Ultra-thin rice papers that produce zero ash. Criss-cross watermark for slow burn.",
    "category": "Accessories",
    "variants": [
      { "w": "Single Pack", "p": "3.00" },
      { "w": "Full Box (50pk)", "p": "125.00" }
    ]
  }
];

const ROLLING_TRAYS_DB = [
  {
    "name": "Raw Large Metal Rolling Tray",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/11/raw-metal-tray-large-500x500.jpg",
    "desc": "Wholesale Raw Large Metal Rolling Tray\n\nKeep your station clean and organized with the classic Raw Large Metal Rolling Tray. Featuring the iconic Raw branding, this heavy-duty tray is designed with high rounded edges to prevent loose herb from spilling. Its smooth, non-stick surface makes rolling a breeze, while the durable metal construction ensures it lasts a lifetime.\n\n**Wholesale Raw Large Metal Rolling Tray**\n\n• Material: Heavy-Duty Metal\n• Size: 11\" x 13.5\"\n• Design: Classic Raw Logo\n• Feature: Rounded Corners\n\nA must-have accessory for any serious smoker. Stocking these trays adds a professional touch to your inventory and offers customers a practical solution for their daily ritual.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Accessories",
    "variants": [
      { "w": "Large Tray", "p": "25.00" }
    ]
  },
  {
    "name": "Santa Cruz Shredder Hemp Tray",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/11/scs-hemp-tray-500x500.jpg",
    "desc": "Eco-friendly biodegradable hemp. Extremely durable with a pour-spout corner for easy cleaning.",
    "category": "Accessories",
    "variants": [
      { "w": "Single Tray", "p": "18.00" }
    ]
  },
  {
    "name": "Raw Small Metal Rolling Tray",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/11/raw-metal-tray-small-500x500.jpg",
    "desc": "Perfect portable size for rolling on the go. Classic Raw design. Size: 7 x 11 inches.",
    "category": "Accessories",
    "variants": [
      { "w": "Small Tray", "p": "15.00" }
    ]
  },
  {
    "name": "Backwoods Collector's Edition Tray",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/10/backwoods-tray-500x500.jpg",
    "desc": "Vibrant limited edition artwork. Smooth surface for a perfect roll every time.",
    "category": "Accessories",
    "variants": [
      { "w": "Standard Size", "p": "22.00" }
    ]
  }
];

const CHOCOLATE_BAKED_DB = [
  {
    "name": "Almond Crunch Bar | 500mg CBD",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Almond-crunch-chocolate-bar-500x500.jpg",
    "desc": "Wholesale Almond Crunch Bar | 500mg CBD\n\nIndulge in wellness with the Almond Crunch Bar. Creamy white chocolate meets the satisfying crunch of ground almonds, infused with 500mg of premium CBD. This bar offers anxiety relief and pain management without the psychoactive high, making it perfect for daily therapeutic use. A delicious, nutty treat that calms the mind and body.\n\n**Wholesale Almond Crunch Bar | 500mg CBD**\n\n• Strength: 500mg CBD\n• Flavor: White Chocolate & Almond\n• Use: Anxiety & Pain Relief\n• Format: 1 Bar\n\nStocking high-dose CBD edibles captures a growing market of wellness-focused consumers. Buy in bulk to secure the best cost-per-milligram value available online.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "22" }]
  },
  {
    "name": "Choc’lit Crunch Bar | 500mg CBD",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/10/KEO-CBD-CHOCOLATE-all-500x500.jpg",
    "desc": "Crispy rice meets smooth chocolate and 500mg CBD for a nostalgic, calming crunch.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "22" }]
  },
  {
    "name": "Fruity Pebbles White Chocolate | 500mg CBD",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/10/Fruity-pebbles-chocolate-bar-500x500.jpg",
    "desc": "Creamy white chocolate with Fruity Pebbles cereal and 500mg CBD infusion.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "22" }]
  },
  {
    "name": "Rice Krispie Bar | 400mg THC",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/signal-2026-01-09-205306-500x500.jpeg",
    "desc": "High potency 400mg THC snack. Made in small batches for consistency and quality.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "18" }]
  },
  {
    "name": "S’mores Cookie Brownies | 400mg THC",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/12/KEO_cookie_new5-500x500.jpg",
    "desc": "Delicious baked s'mores brownie with 400mg THC. A blissful and potent treat.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "22" }]
  },
  {
    "name": "Aurora Milk Chocolate | 500mg THC",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/12/buy-keo-chocolate-aurora-milk-chocolate-copy-500x500.jpg",
    "desc": "Wholesale Aurora Milk Chocolate | 500mg THC\n\nExperience a galactic burst of flavor with Aurora Milk Chocolate. This unique bar features smooth milk chocolate swirled with popping sugars that dance on your palate. Infused with a heavy-hitting 500mg dose of THC, it delivers intense relaxation and euphoria. Perfect for high-tolerance users looking for a fun and potent edible experience.\n\n**Wholesale Aurora Milk Chocolate | 500mg THC**\n\n• Potency: 500mg THC\n• Effect: Intense Euphoria\n• Texture: Smooth with Popping Candy\n• Type: Milk Chocolate\n\nElevate your edible inventory with this interactive treat. Our wholesale program ensures consistent stock of high-potency items that drive repeat business.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "26", "old_p": "40" }]
  },
  {
    "name": "Cookies ’N’ Crème Chocolate | 500mg THC",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/12/buy-keo-chocolate-cookie-and-cream-1-500x500.jpg",
    "desc": "Creamy white chocolate with crunchy cookie bits and 500mg THC.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "26", "old_p": "40" }]
  },
  {
    "name": "Macadamia Nut White Chocolate Cookie | 400mg THC",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/03/Keo-cookie-macadamia-nut-white-chocolate-cookies-copy-500x500.jpg",
    "desc": "3 Cookies per pack (133mg each). Total 400mg THC. Discreet and delicious.",
    "category": "Edibles",
    "variants": [{ "w": "3 Pack", "p": "24", "old_p": "30" }]
  },
  {
    "name": "Strawberry Shortcake White Chocolate | 500mg THC",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/12/buy-keo-chocolate-strawberry-shortcake-white-chocolate-copy-1-500x500.jpg",
    "desc": "Wholesale Strawberry Shortcake White Chocolate | 500mg THC\n\nSavor the taste of summer with Strawberry Shortcake White Chocolate. Real strawberry extract and crunchy cookie crumbles are blended into creamy white chocolate for a nostalgic dessert experience. With 500mg of THC, this bar is as potent as it is delicious, offering a deep, body-melting high ideal for evening relaxation.\n\n**Wholesale Strawberry Shortcake White Chocolate | 500mg THC**\n\n• Potency: 500mg THC\n• Flavor: Strawberry & Cookie\n• Base: White Chocolate\n• Experience: Deep Relaxation\n\nA top-seller for dessert lovers. Our bulk options provide the best margins on the market for premium infused chocolates.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Edibles",
    "variants": [{ "w": "1 Bar", "p": "26", "old_p": "40" }]
  }
];

const TINCTURE_DB = [
  {
    "name": "CBD Oil Tincture | 5000mg | Keo Edibles",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2023/07/unflavored-bottle-scaled-500x500.jpg",
    "desc": "Wholesale CBD Oil Tincture | 5000mg\n\nMaximize relief with our ultra-potent 5000mg CBD Oil Tincture. Formulated with pure CBD isolate and organic MCT oil, this unflavored tincture is designed for versatility and fast absorption. It targets chronic pain, inflammation, and anxiety without any psychoactive effects. Ideal for daily wellness regimens requiring higher dosages.\n\n**Wholesale CBD Oil Tincture | 5000mg**\n\n• Strength: 5000mg CBD\n• Type: Isolate (THC-Free)\n• Base: Organic MCT Oil\n• Flavor: Unflavored\n\nProvide your customers with medical-grade options. Buying this high-strength tincture in bulk offers significant savings compared to standard retail pricing.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Tinctures",
    "variants": [{ "w": "5000mg Bottle", "p": "120" }]
  },
  {
    "name": "1:1 THC:CBD Tincture | Indica | Keo Edibles",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2020/10/buy-cbd-thc-2000mg-tincture-500x500.jpg",
    "desc": "Balanced 1:1 ratio. Great for insomnia, migraines, and deep relaxation. Indica base.",
    "category": "Tinctures",
    "variants": [{ "w": "2000mg Total", "p": "60" }]
  },
  {
    "name": "1:1 Orange Tincture | Sativa | Twisted Extracts",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/05/TE-EXTRASTRENGTH-1-1-SATIVA-500x500.jpeg",
    "desc": "Extreme Strength: 600mg THC + 600mg CBD. Orange flavor. Focus and energy-driven Sativa.",
    "category": "Tinctures",
    "variants": [{ "w": "1200mg Total", "p": "90" }]
  },
  {
    "name": "3:1 Sativa Tincture | Twisted Extracts",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2020/04/TE_Drops_Sativa3to1combo-500x500.jpg",
    "desc": "225mg CBD & 75mg THC. Designed for creative focus and anxiety relief without heavy sedation.",
    "category": "Tinctures",
    "variants": [{ "w": "300mg Total", "p": "50" }]
  },
  {
    "name": "30 CBD Oil Drops | 900mg | Twisted Extracts",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2020/01/TE_Drops_CBD30combo-500x500.jpg",
    "desc": "Wholesale Twisted Extracts CBD Drops | 900mg\n\nExperience pure, consistent relief with Twisted Extracts 30 CBD Oil Drops. Each bottle contains 900mg of high-quality CBD, delivering 30mg per full dropper. Infused with avocado oil for superior bioavailability, this tincture is perfect for managing daily stress, pain, and inflammation while maintaining mental clarity. A reliable staple for any wellness routine.\n\n**Wholesale Twisted Extracts CBD Drops | 900mg**\n\n• Content: 900mg CBD Total\n• Dose: 30mg per Dropper\n• Carrier: Avocado Oil\n• Effect: Calm & Pain Relief\n\nTrusted by patients nationwide. Our wholesale access ensures you can supply this top-tier therapeutic product at competitive rates.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Tinctures",
    "variants": [{ "w": "900mg Bottle", "p": "90" }]
  },
  {
    "name": "Pet CBD Tincture | 250mg | Keo Edibles",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/06/buy-keo-tincture-for-small-pets-copy-500x500.jpg",
    "desc": "All-natural Wild Alaskan Salmon Oil infused with CBD. Fast-acting for pet anxiety and pain.",
    "category": "Tinctures",
    "variants": [{ "w": "Small Pets", "p": "45" }]
  },
  {
    "name": "Pet CBD Tincture | 500mg | Keo Edibles",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/06/buy-keo-tincture-for-large-pets-copy-500x500.jpg",
    "desc": "Stronger dose for larger pets. Salmon oil base for easy digestion and great taste.",
    "category": "Tinctures",
    "variants": [{ "w": "Large Pets", "p": "55" }]
  },
  {
    "name": "THC Oil Tinctures | Keo Edibles",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2020/10/buy-thc-2000mg-tincture-500x500.jpg",
    "desc": "Full-spectrum THC in organic MCT oil. Fast-acting and tasteless. 1000mg or 2000mg options.",
    "category": "Tinctures",
    "variants": [
      { "w": "1000mg", "p": "60" },
      { "w": "2000mg", "p": "80" }
    ]
  }
];

const VAPE_INVENTORY_DB = [
  {
    "name": "Keo Extracts Disposable | 3ML",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2024/11/Gorilla-4-Disposable-Pen-3000mg-500x500.jpg",
    "desc": "Wholesale Keo Extracts Disposable | 3ML Vapes\n\nExperience the pinnacle of potency with our Keo Extracts Disposable Vapes. Featuring a massive 3ML tank, these pens are designed for extended sessions without compromising flavor. Infused with solventless, lab-tested distillate, every draw delivers pure, unadulterated terpene profiles ranging from deep, earthy Indicas to vibrant, citrusy Sativas. Ideally suited for connoisseurs demanding high-capacity convenience.\n\n**Wholesale Keo Extracts Disposable | 3ML Vapes**\n\n• Capacity: 3ML Tank\n• Battery: USB-C Rechargeable\n• Purity: Solventless Distillate\n• Variants: Indica, Sativa, Hybrid\n\nOur wholesale pricing allows you to stock up on premium hardware that flies off the shelves. Unlike local dispensaries, we offer bulk incentives that maximize your margin while providing a top-tier product that rivals any boutique brand.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Vapes",
    "variants": [
      { "w": "Indica", "p": "48" },
      { "w": "Sativa", "p": "48" },
      { "w": "Hybrid", "p": "48" }
    ]
  },
  {
    "name": "So High Extracts Disposable | 2ML",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2025/06/sohigh-disposible-2ml-sativa-cover-500x500.jpeg",
    "desc": "Wholesale So High Extracts Disposable | 2ML Vapes\n\nUnlock premium BC quality with So High Extracts. These 2ML disposable pens are engineered for consistency, testing at over 92% THC for a heavy-hitting experience. Infused with natural terpenes, the flavor profile is smooth, authentic, and free from artificial aftertastes. Perfect for users seeking a powerful, discreet, and reliable vaping solution on the go.\n\n**Wholesale So High Extracts Disposable | 2ML Vapes**\n\n• Potency: 92%+ THC\n• Capacity: 2ML\n• Terpenes: Natural Infusion\n• Origin: Premium BC Quality\n\nBuying direct gives you access to fresh inventory that hasn't sat in a middleman's warehouse. Our bulk program is designed for serious buyers looking for high-turnover products with established brand recognition.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Vapes",
    "variants": [{ "w": "2ML Pen", "p": "40" }]
  },
  {
    "name": "White Tip Distillate Carts | 1.1ML",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2021/01/buy-no-name-vape-1-500x500.jpg",
    "desc": "Wholesale White Tip Distillate Carts | 1.1ML\n\nUniversal compatibility meets ultra-pure potency. Our White Tip Distillate Carts feature a 1.1ML capacity and utilize advanced ceramic coil technology to prevent burning and preserve flavor. The distillate is refined to perfection, offering a clean, potent high that satisfies daily users. Compatible with any standard 510 thread battery.\n\n**Wholesale White Tip Distillate Carts | 1.1ML**\n\n• Thread: 510 Universal\n• Capacity: 1.1ML\n• Coil: Ceramic Core\n• Oil: Ultra-Pure Distillate\n\nSecure the best rates on essential vape inventory. These carts are a staple for any shop or bulk buyer, offering reliable performance at a price point that guarantees excellent ROI compared to local sourcing.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Vapes",
    "variants": [{ "w": "Single Cart", "p": "30" }]
  },
  {
    "name": "XO Extracts Shatter Carts | 1ML",
    "img": "https://www.bulkbuddy.co/wp-content/uploads/2020/03/xo-extracts-liquid-thc-carts-500x500.jpg",
    "desc": "Wholesale XO Extracts Shatter Carts | 1ML\n\nElevate beyond standard distillate with XO Extracts Shatter Carts. Filled with full-spectrum liquid shatter, these carts provide a robust, flower-like entourage effect that pure distillate often lacks. Expect rich, complex terpene profiles and a more rounded, powerful high. A premium choice for users who appreciate the depth of concentrates in a convenient format.\n\n**Wholesale XO Extracts Shatter Carts | 1ML**\n\n• Content: Full-Spectrum Liquid Shatter\n• Capacity: 1ML\n• Effect: Entourage Effect\n• Profile: Rich Terpenes\n\nOffer your customers a true concentrate experience in a vape format. Our wholesale shatter carts provide a unique selling proposition that separates your inventory from generic distillate options.\n\nOptimized for fast, discreet delivery to bulk buyers in Texas, Ohio, and New Jersey.",
    "category": "Vapes",
    "variants": [{ "w": "1ML Cart", "p": "38" }]
  }
];

// --- HYDRATION ---

export const INITIAL_PRODUCTS: Product[] = [
  // 1. HYBRIDS
  ...HYBRIDS_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    category: 'Cannabis',
    // Logic updated to ensure description is always a string and not the price array
    description: `Premium ${d[2]} strain. Potent and fresh.`, 
    type: determineType(d[0] as string, d[2] as string),
    price: Number(((d[3] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 22 + (i % 8),
    inStock: true,
    rating: 4.5,
    reviews: 5 + i,
    variants: createVariants(d[3] as number[])
  })),

  // 2. CRAFT FLOWERS (Price Logic Included)
  ...CRAFT_FLOWERS_DB.map((d, i) => {
    const rawPrice = d[2] as number;
    let basePrice = rawPrice;
    if (rawPrice > 400) basePrice = rawPrice / 16;
    else if (rawPrice >= 200) basePrice = rawPrice / 4;
    
    const adjustedBase = Number((basePrice * PRICE_MULTIPLIER).toFixed(2));

    return {
      id: slugify(d[0] as string),
      name: d[0] as string,
      image: d[1] as string,
      description: "Premium Cannabis Flower. " + d[3],
      category: 'Cannabis',
      type: determineType(d[0] as string),
      price: adjustedBase,
      thcPercent: 28,
      inStock: true,
      rating: 4.8,
      reviews: 4 + i,
      variants: [
        { weight: "Ounce", price: adjustedBase },
        { weight: "Quarter Pound", price: Number((basePrice * 4 * 0.9 * PRICE_MULTIPLIER).toFixed(2)) },
        { weight: "Half Pound", price: Number((basePrice * 8 * 0.85 * PRICE_MULTIPLIER).toFixed(2)) },
        { weight: "Pound", price: Number((basePrice * 16 * 0.8 * PRICE_MULTIPLIER).toFixed(2)) }
      ]
    };
  }),

  // 3. INDICA
  ...INDICA_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    description: d[2] as string,
    type: StrainType.INDICA,
    category: 'Cannabis',
    price: Number(((d[3] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 26,
    inStock: true,
    rating: 5,
    reviews: 12,
    variants: createVariants(d[3] as number[])
  })),

  // 4. MIXED BATCH
  ...MIXED_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: determineType(d[0] as string, d[2] as string),
    category: 'Cannabis',
    description: d[3] as string,
    price: Number(((d[4] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 28,
    inStock: true,
    rating: 5,
    variants: createVariants(d[4] as number[])
  })),

  // 5. CRAFT
  ...CRAFT_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: determineType(d[0] as string, d[2] as string),
    category: 'Cannabis',
    description: d[3] as string,
    price: Number(((d[4] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 30,
    inStock: true,
    rating: 5,
    reviews: 15 + i,
    variants: createVariants(d[4] as number[])
  })),

  // 6. SHAKE
  ...SHAKE_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: d[2] as string,
    category: 'Cannabis',
    description: d[3] as string,
    price: Number(((d[4] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 20,
    inStock: true,
    rating: 4.2,
    variants: createVariants(d[4] as number[])
  })),

  // 7. REQUESTED SHAKE/MISC (UPDATED MAPPING)
  ...REQUESTED_SHAKE_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Shake n Trim',
    category: 'Cannabis',
    description: d.desc,
    price: Number((d.price * PRICE_MULTIPLIER).toFixed(2)),
    inStock: true,
    rating: 4.5
  })),

  // 8. AAA
  ...AAA_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: 'AAA Weed',
    category: 'Cannabis',
    description: d[3] as string,
    price: Number(((d[4] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 24,
    inStock: true,
    rating: 4.4,
    variants: createVariants(d[4] as number[])
  })),

  // 9. AAAA
  ...AAAA_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: 'AAAA Weed',
    category: 'Cannabis',
    description: d[2] as string,
    price: Number(((d[3] as number[])[0] * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 29,
    inStock: true,
    rating: 4.9,
    reviews: 8 + i,
    variants: createVariants(d[3] as number[])
  })),
  
  // 10. CANDY (Edibles)
  ...CANDY_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: determineType(d[0] as string),
    category: 'Edibles',
    description: "Premium Candy Edible.",
    price: Number(((d[2] as number) * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 0, 
    inStock: true,
    rating: 4.8,
    reviews: 3 + i
  })),
  
  // 11. CBD PRODUCTS
  ...CBD_DB.map((d, i) => ({
    id: slugify(d[0] as string),
    name: d[0] as string,
    image: d[1] as string,
    type: StrainType.CBD,
    category: 'CBD',
    description: d[3] as string,
    price: Number(((d[2] as number) * PRICE_MULTIPLIER).toFixed(2)),
    thcPercent: 0, 
    inStock: true,
    rating: 5,
    reviews: 2 + i
  })),

  // 12. HASH (Concentrates)
  ...HASH_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Hash',
    category: 'Concentrates',
    description: d.desc,
    price: Number((parseFloat(d.variants[d.variants.length - 1].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 3 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 13. SHATTER (Concentrates)
  ...SHATTER_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Shatter',
    category: 'Concentrates',
    description: d.desc,
    price: Number((parseFloat(d.variants[d.variants.length - 1].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 4 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 14. VAPES (Updated Inventory)
  ...VAPE_INVENTORY_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: StrainType.HYBRID,
    category: 'Vapes',
    description: d.desc,
    price: Number((parseFloat(d.variants[0].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 4 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 15. CAVIAR (Concentrates)
  ...CAVIAR_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Caviar',
    category: 'Concentrates',
    description: d.desc,
    price: Number((parseFloat(d.variants[d.variants.length - 1].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: d.rating,
    reviews: 4 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 16. ROLLING PAPERS (Accessories)
  ...ROLLING_PAPERS_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Rolling Paper & Filters Tips',
    category: 'Accessories',
    description: d.desc,
    price: Number((parseFloat(d.variants[0].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 2 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 17. ROLLING TRAYS (Accessories)
  ...ROLLING_TRAYS_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Rolling Trays',
    category: 'Accessories',
    description: d.desc,
    price: Number((parseFloat(d.variants[0].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 1 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 18. CHOCOLATE & BAKED GOODS (Edibles)
  ...CHOCOLATE_BAKED_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Chocolate & Baked Goods',
    category: 'Edibles',
    description: d.desc,
    price: Number((parseFloat(d.variants[0].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 2 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),

  // 19. TINCTURES (Edibles)
  ...TINCTURE_DB.map((d, i) => ({
    id: slugify(d.name),
    name: d.name,
    image: d.img,
    type: 'Tinctures & Oils',
    category: 'Edibles',
    description: d.desc,
    price: Number((parseFloat(d.variants[0].p) * PRICE_MULTIPLIER).toFixed(2)), 
    inStock: true,
    rating: 5,
    reviews: 1 + i,
    variants: d.variants.map(v => ({
        weight: v.w,
        price: Number((parseFloat(v.p) * PRICE_MULTIPLIER).toFixed(2))
    }))
  })),
];

export const MAIN_MENU = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'How to pay', path: '/how-to-pay' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
];

export const CATEGORIES = [
  { 
    name: 'Cannabis', 
    subcategories: [
      'Indica',
      'Sativa',
      'Hybrid',
      'AAAA Weed',
      'AAA Weed',
      'AA Weed',
      'Pre-rolls',
      'Shake n Trim',
      'Cannabis Flower'
    ] 
  },
  { 
    name: 'Concentrates', 
    subcategories: ['Budder', 'Caviar', 'Distillate', 'Hash', 'Kief', 'Live Resin', 'Shatter', 'THCa Diamond'] 
  },
  { 
    name: 'Edibles', 
    subcategories: ['Candy', 'Capsules', 'Chocolate & Baked Goods', 'Tinctures & Oils'] 
  },
  { name: 'Vapes', subcategories: [] },
  { name: 'CBD', subcategories: [] },
  { 
    name: 'Accessories', 
    subcategories: ['Rolling Paper & Filters Tips', 'Rolling Trays'] 
  },
];