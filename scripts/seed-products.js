require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const Product = require("../models/product");

const products = [
  { nameproduct: "La Roche-Posay Anthelios SPF 50+", price: 58, category: "Protection solaire", description: "Protection haute, texture légère et finition invisible.", icon: "☀️", imageUrl: "/images/sunscreen.jpg" },
  { nameproduct: "Bioderma Sensibio H2O", price: 32, category: "Soin visage", description: "Eau micellaire douce pour nettoyer les peaux sensibles.", icon: "🧴", imageUrl: "/images/micellar-water.jpg" },
  { nameproduct: "Avène Eau Thermale", price: 24, category: "Soin visage", description: "Apaise les sensations d’inconfort avec une eau thermale fraîche.", icon: "💧", imageUrl: "/images/thermal-water.jpg" },
  { nameproduct: "Mustela Hydra Bébé Lotion 500 ml", price: 39, category: "Bébé", description: "Hydrate durablement la peau délicate des nourrissons.", icon: "🍼", imageUrl: "/images/baby-care.jpg" },
  { nameproduct: "Uriage Bariésun SPF 50+", price: 49, category: "Protection solaire", description: "Protection solaire haute résistance pour toute la famille.", icon: "🌤️", imageUrl: "/images/sun-care.jpg" },
  { nameproduct: "Thermomètre électronique", price: 18, category: "Matériel médical", description: "Mesure rapide et précise avec affichage lisible.", icon: "🌡️", imageUrl: "/images/thermometer.jpg" },
  { nameproduct: "Complexe Vitamines & Minéraux", price: 28.5, category: "Compléments", description: "Associe vitamines essentielles et oligoéléments.", icon: "💊", imageUrl: "/images/vitamins.jpg" },
  { nameproduct: "Paracétamol 500 mg", price: 4.8, category: "Médicaments", description: "Soulage les douleurs légères à modérées.", icon: "💊", imageUrl: "/images/medicine.jpg" },
  { nameproduct: "Crème hydratante visage", price: 36, category: "Soin visage", description: "Nourrit la peau et renforce son confort.", icon: "🧴", imageUrl: "/images/cream.jpg" },
  { nameproduct: "Shampooing doux", price: 21.5, category: "Hygiène", description: "Nettoie doucement tout en préservant la souplesse.", icon: "🧴", imageUrl: "/images/shampoo.jpg" },
  { nameproduct: "Trousse de premiers secours", price: 42, category: "Matériel médical", description: "Contient les essentiels pratiques pour les petits accidents.", icon: "🩹", imageUrl: "/images/first-aid.jpg" },
  { nameproduct: "Masques chirurgicaux", price: 12, category: "Hygiène", description: "Masques jetables confortables pour un usage quotidien.", icon: "😷", imageUrl: "/images/mask.jpg" },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);

  let inserted = 0;
  for (const product of products) {
    const exists = await Product.exists({ nameproduct: product.nameproduct });
    if (!exists) {
      await Product.create(product);
      inserted += 1;
    }
  }

  const total = await Product.countDocuments();
  console.log(`Atlas: ${mongoose.connection.name} | inserted: ${inserted} | total: ${total}`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
