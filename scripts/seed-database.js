require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const User = require("../models/user");
const Product = require("../models/product");
const Contact = require("../models/contact");
const Order = require("../models/order");

const users = [
  { name: "Sara Ben Ali", email: "sara.benali@example.tn", age: 28, isAdmin: false },
  { name: "Yasmine Trabelsi", email: "yasmine.trabelsi@example.tn", age: 34, isAdmin: false },
  { name: "Administrateur PharmaPlus", email: "admin@pharmaplus.tn", age: 30, isAdmin: true },
];

const contacts = [
  { name: "Mariem Haddad", email: "mariem.haddad@example.tn", message: "Bonjour, est-ce que le thermomètre est disponible en livraison ?" },
  { name: "Ali Mansour", email: "ali.mansour@example.tn", message: "Pouvez-vous me conseiller une crème hydratante pour peau sensible ?" },
  { name: "Nadia Jaziri", email: "nadia.jaziri@example.tn", message: "Quels sont les horaires de livraison cette semaine ?" },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const products = await Product.find().limit(3);

  const userResult = await seedUnique(User, users, "email");
  const contactResult = await seedUnique(Contact, contacts, "email");

  const orderDocuments = [
    {
      id: "PP-DEMO-001",
      customer: { name: "Sara Ben Ali", phone: "+216 20 111 222", address: "Tunis Centre", payment: "À la livraison" },
      items: products.map((product) => ({ _id: product._id, nameproduct: product.nameproduct, price: product.price, quantity: 1 })),
      total: products.reduce((sum, product) => sum + Number(product.price), 0),
      status: "Confirmée",
    },
    {
      id: "PP-DEMO-002",
      customer: { name: "Yasmine Trabelsi", phone: "+216 25 333 444", address: "La Marsa", payment: "À la livraison" },
      items: products.slice(0, 1).map((product) => ({ _id: product._id, nameproduct: product.nameproduct, price: product.price, quantity: 2 })),
      total: products.length ? Number(products[0].price) * 2 : 0,
      status: "En préparation",
    },
  ];

  const orderResult = await seedUnique(Order, orderDocuments, "id");

  console.log(JSON.stringify({
    database: mongoose.connection.name,
    users: { inserted: userResult.inserted, total: await User.countDocuments() },
    contacts: { inserted: contactResult.inserted, total: await Contact.countDocuments() },
    orders: { inserted: orderResult.inserted, total: await Order.countDocuments() },
  }));

  await mongoose.disconnect();
}

async function seedUnique(model, documents, key) {
  let inserted = 0;
  for (const document of documents) {
    const exists = await model.exists({ [key]: document[key] });
    if (!exists) {
      await model.create(document);
      inserted += 1;
    }
  }
  return { inserted };
}

seed().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
