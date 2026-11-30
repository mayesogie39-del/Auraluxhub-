// Photos live in /img/pNN.jpg (+ .webp) in this repo. Until those files exist the site
// falls back to the original Aura Luxe Hub photo address below.
export const IMG_BASE = "https://sensational-sunshine-c6ceee.netlify.app";
export const PHOTO_V = "3";
export const imgSrc = (id) => ({ webp: `img/${id}.webp`, jpg: `img/${id}.jpg`, remote: `${IMG_BASE}/img/${id}.jpg` });

// [category, name, size, price in naira, variants]
const rows = [
  ["Face Moisturiser", "Skin1004 Centella Tone Brightening Capsule Cream", "75 ml", 18000],
  ["Body Tools", "Pure Beauty Exfoliating Bath Glove", "", 2000],
  ["Body Wash", "Naturium The Smoother Glycolic Acid Body Wash", "500 ml", 40000],
  ["Cleanser", "Face Facts Ceramide Foaming Cleanser", "400 ml", 8000],
  ["Body Lotion", "Nubiance Anti-Dark Spot Body Lotion", "500 ml", 34000],
  ["Body Oil", "Veet Gold Turmeric Super Whitening Oil", "200 ml", 5000],
  ["Serum & Treatment", "Skin1004 Centella Tone Brightening Capsule Ampoule", "50 ml", 17000],
  ["Body Lotion", "EOS Shea Better 24H Moisture Body Lotion, Jasmine Peach", "473 ml", 21000],
  ["Body Lotion", "EOS Shea Better 24H Moisture Body Lotion, Vanilla Cashmere", "473 ml", 21000],
  ["Cleanser", "Skin1004 Centella Tone Brightening Cleansing Gel Foam", "125 ml", 20000],
  ["Serum & Treatment", "Axis-Y PHA Resurfacing Peel", "50 ml", 15500],
  ["Fragrance", "Castle Bejar Prive Rumor Eau de Parfum", "100 ml", 18000],
  ["Body Oil", "Veet Gold Retinol Body Corrector Oil", "200 ml", 5000],
  ["Toner", "Axis-Y Dark Spot Correcting Glow Toner", "125 ml", 18000],
  ["Toner", "Sadoer Collagen Anti-Aging Face Toner", "120 ml", 28000],
  ["Body Lotion", "Topicrem Mela Unifying Ultra-Moisturizing Milk", "500 ml", 66000],
  ["Cleanser", "Face Facts Ceramide Oil Control Foaming Cleanser", "200 ml", 7500],
  ["Body Lotion", "La Roche-Posay Lipikar AP+M Triple-Action Balm 72H", "400 ml", 31000],
  ["Body Lotion", "Naturium Bio-Lipid Restoring Body Lotion", "414 ml", 42000],
  ["Serum & Treatment", "Axis-Y Dark Spot Correcting Glow Serum", "50 ml", 15500],
  ["Toner", "Estelin 5D HA Moisturizing Toner (Hyaluronic Acid)", "", 6000],
  ["Body Wash", "St. Ives Body Wash", "650 ml", 7500, ["Vanilla & Oat Milk", "Pink Lemon & Mandarin Orange", "Sea Salt & Pacific Kelp"]],
  ["Toner", "Estelin NA Whitening Toner", "", 6000],
  ["Body Wash", "Dove Body Wash", "750 ml", 8000, ["Pampering (Shea Butter & Vanilla)", "Relaxing (Jasmine & Coconut Milk)", "Glowing (Rice Water & Lotus Flower)"]],
  ["Sun Care", "Nivea UV Super Water Gel SPF 50 PA+++", "", 17000],
  ["Body Wash", "Beauty Routine Shower Gel with Walnut Scrub", "800 ml", 8000, ["Orange Extract Vitamin C (Brightening)", "Rose Extract Kojic Acid (Even Tone)", "Coconut Glutathione (Natural Glow)"]],
  ["Toner", "Estelin VC Brightening Toner (Vitamin C)", "", 6000],
  ["Toner", "Estelin VA Age-Defying Toner", "", 6000],
  ["Body Wash", "Skin By Zaron Vitamin C Body Wash", "650 ml", 14000],
  ["Toner", "Estelin CE Repair Toner (Ceramide)", "", 6000],
  ["Toner", "Estelin AHA Rejuvenate Toner", "", 6000],
  ["Body Wash", "Clini-tone All-Over Glow Body Wash", "1000 ml", 9000, ["Radiant Vitamin C + Kojic Acid", "Deep Moisturizing (Shea Butter)", "Mild Lightening (Glutathione)"]],
  ["Body Lotion", "Skin By Zaron Vitamin C Brightening Body Lotion", "500 ml", 15000],
  ["Body Lotion", "Eucerin Intensive Repair Lotion", "500 ml", 21000],
  ["Body Wash", "Medix 5.5 Body Wash", "444 ml", 21000, ["Vitamin C + Niacinamide (Radiant Glow)", "Glycolic + Lactic Acid (Skin Perfecting)"]],
  ["Body Lotion", "Clini-tone Body Butter Lotion", "400 ml", 8500, ["Butter Milk (Lactic Acid)", "Radiant Vitamin C + Kojic Acid", "Deep Moisturizing (Shea Butter)"]],
  ["Body Lotion", "St. Ives Body Lotion", "621 ml", 7000, ["Renewing (Collagen & Elastin)", "Hydrating (Vitamin E & Avocado)", "Smoothing (Rose & Argan Oil)"]],
  ["Body Lotion", "Advanced Korean Skin Bright & Moisture Body Lotion", "500 ml", 16000],
  ["Body Lotion", "Medix 5.5 Vitamin C + Turmeric Body Cream", "444 ml", 21000],
  ["Body Lotion", "Aqua Rich Body Lotion", "500 ml", 11000, ["Glow", "Bright + Balance", "Hydrating + Bright", "Hydrate + Protect (Ceramide)"]],
  ["Deodorant", "Suger Perfumed Deodorant Body Spray", "200 ml", 3500, ["Suger Candy (red)", "Suger (black)"]],
  ["Deodorant", "Rexona Advanced Protection Antibacterial 72H Anti-Perspirant Spray", "", 4500],
  ["Deodorant", "Riggs London & Nivea Men Roll-On Deodorant", "", 2200, ["Riggs London Legend 48H", "Nivea Men Dry Impact 72H"]],
  ["Deodorant", "Rexona MotionSense Antibacterial Protection 48H Anti-Perspirant Spray", "", 4500],
  ["Deodorant", "Riggs London For Kids Perfumed Deodorant Body Spray", "150 ml", 2500, ["Little Champs (yellow)", "Lil Aviator (blue)"]],
  ["Deodorant", "Old Spice Fresh High Endurance Deodorant Stick (Pack of 3)", "3 x 63 g", 6000],
  ["Deodorant", "Brut Original Deodorant Spray", "", 4000],
  ["Deodorant", "Storm Kids Perfumed Deodorant Body Spray", "150 ml", 2500, ["Cute", "Dino"]],
  ["Deodorant", "Nivea Fresh Energy Antibacterial 72H Anti-Perspirant Roll-On", "50 ml", 2200],
  ["Fragrance", "Lasgidi Body Mist", "100 ml", 2500, ["Vanilla Crush", "Candy Crush", "Pinky Crush"]],
  ["Fragrance", "9am / 9pm Eau de Parfum", "50 ml", 7500, ["9am (blue)", "9pm (black)", "9am pour Femme (pink)"]],
  ["Deodorant", "TAG Ultra Dry Cool Breeze 48H Roll-On Deodorant", "", 1500],
  ["Fragrance", "Touch Concentrated Perfume Oil", "5 ml", 1500, ["Pink Edition", "Majestic Oud"]],
  ["Serum & Treatment", "The Ordinary Lactic Acid 10% + HA", "30 ml", 20000],
  ["Fragrance", "Surrati Concentrated Roll-On Perfume Oil", "", 2200, ["Sugar Baby", "Bushra", "Black Oud"]],
  ["Serum & Treatment", "Anua Azelaic Acid 10+ Hyaluron Redness Soothing Serum", "30 ml", 21500],
  ["Serum & Treatment", "The Ordinary Hyaluronic Acid 2% + B5", "30 ml", 20000],
  ["Fragrance", "Suger Eau de Parfum", "30 ml", 6000, ["Suger Daddy", "Suger Mummy"]],
  ["Deodorant", "Confetti London Wish Perfumed Deodorant Body Spray", "250 ml", 4000],
];

export const products = rows.map(([category, name, size, price, variants = []], i) => {
  const n = String(i + 1).padStart(2, "0");
  return { id: `p${n}`, category, name, size, price, variants, image: `img/p${n}.jpg` };
});

export const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
