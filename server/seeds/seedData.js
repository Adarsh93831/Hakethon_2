const path = require("path");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

const connectDB = require("../config/db");
const Category = require("../models/Category");
const Product = require("../models/Product");
const User = require("../models/User");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const categorySeeds = [
  {
    name: "Burgers",
    description: "Juicy burgers made fresh with bold flavors.",
    logo: "https://dummyimage.com/300x300/f18f01/ffffff.png&text=Burgers",
  },
  {
    name: "Beverages",
    description: "Refreshing drinks for every meal.",
    logo: "https://dummyimage.com/300x300/2e86de/ffffff.png&text=Beverages",
  },
  {
    name: "Sides",
    description: "Crispy and tasty side bites.",
    logo: "https://dummyimage.com/300x300/20bf6b/ffffff.png&text=Sides",
  },
  {
    name: "Desserts",
    description: "Sweet treats to complete your order.",
    logo: "https://dummyimage.com/300x300/eb3b5a/ffffff.png&text=Desserts",
  },
];

const productSeeds = [
  {
    title: "Spicy Chicken Burger",
    description:
      "A crispy chicken patty layered with spicy mayo, fresh lettuce, and toasted buns. Perfect for spice lovers.",
    image: "https://dummyimage.com/900x700/f39c12/ffffff.png&text=Spicy+Chicken+Burger",
    cost: 229,
    taxPercent: 18,
    categoryName: "Burgers",
    stock: 35,
    addOns: [
      { name: "Extra Cheese", price: 30 },
      { name: "Jalapeno Sauce", price: 20 },
      { name: "Crispy Onion", price: 25 },
    ],
    combos: [
      { productTitle: "Classic Fries", discountPercent: 10 },
      { productTitle: "Coke Float", discountPercent: 8 },
    ],
  },
  {
    title: "Classic Veg Burger",
    description:
      "A wholesome veg patty burger with fresh tomatoes, crunchy lettuce, and creamy dressing for a satisfying bite.",
    image: "https://dummyimage.com/900x700/27ae60/ffffff.png&text=Classic+Veg+Burger",
    cost: 179,
    taxPercent: 12,
    categoryName: "Burgers",
    stock: 42,
    addOns: [
      { name: "Cheese Slice", price: 25 },
      { name: "Mint Mayo", price: 15 },
    ],
    combos: [{ productTitle: "Classic Fries", discountPercent: 7 }],
  },
  {
    title: "Double Crunch Burger",
    description:
      "Two crunchy patties stacked with smoky sauce and onions. Built for big hunger and bigger taste.",
    image: "https://dummyimage.com/900x700/d35400/ffffff.png&text=Double+Crunch+Burger",
    cost: 289,
    taxPercent: 18,
    categoryName: "Burgers",
    stock: 28,
    addOns: [
      { name: "Cheese Burst", price: 40 },
      { name: "Peri Peri Sprinkle", price: 18 },
    ],
    combos: [{ productTitle: "Iced Lemon Soda", discountPercent: 10 }],
  },
  {
    title: "Coke Float",
    description:
      "Classic cola served chilled with a smooth vanilla scoop for a fizzy and creamy refreshment.",
    image: "https://dummyimage.com/900x700/34495e/ffffff.png&text=Coke+Float",
    cost: 99,
    taxPercent: 5,
    categoryName: "Beverages",
    stock: 60,
    addOns: [
      { name: "Extra Vanilla Scoop", price: 35 },
      { name: "Chocolate Drizzle", price: 20 },
    ],
    combos: [],
  },
  {
    title: "Iced Lemon Soda",
    description:
      "A zesty sparkling lemon cooler with crushed ice. Crisp, light, and perfect with spicy meals.",
    image: "https://dummyimage.com/900x700/f1c40f/2d3436.png&text=Iced+Lemon+Soda",
    cost: 89,
    taxPercent: 5,
    categoryName: "Beverages",
    stock: 55,
    addOns: [{ name: "Mint Boost", price: 10 }],
    combos: [],
  },
  {
    title: "Chocolate Shake",
    description:
      "Rich chocolate milkshake blended until creamy and topped with chocolate chips for extra indulgence.",
    image: "https://dummyimage.com/900x700/6d4c41/ffffff.png&text=Chocolate+Shake",
    cost: 149,
    taxPercent: 5,
    categoryName: "Beverages",
    stock: 30,
    addOns: [
      { name: "Whipped Cream", price: 20 },
      { name: "Choco Chips", price: 18 },
    ],
    combos: [],
  },
  {
    title: "Classic Fries",
    description:
      "Golden, crispy potato fries with a fluffy center. A timeless side for every combo.",
    image: "https://dummyimage.com/900x700/f7b731/ffffff.png&text=Classic+Fries",
    cost: 109,
    taxPercent: 12,
    categoryName: "Sides",
    stock: 70,
    addOns: [
      { name: "Peri Peri Seasoning", price: 15 },
      { name: "Cheese Dip", price: 25 },
    ],
    combos: [],
  },
  {
    title: "Loaded Nachos",
    description:
      "Crunchy nachos layered with tangy salsa, creamy dip, and melted cheese for a share-worthy side.",
    image: "https://dummyimage.com/900x700/f0932b/ffffff.png&text=Loaded+Nachos",
    cost: 169,
    taxPercent: 12,
    categoryName: "Sides",
    stock: 32,
    addOns: [
      { name: "Extra Salsa", price: 20 },
      { name: "Cheese Sauce", price: 30 },
    ],
    combos: [],
  },
  {
    title: "Garlic Bread Bites",
    description:
      "Toasted garlic bread bites brushed with herbed butter and served warm for the perfect side snack.",
    image: "https://dummyimage.com/900x700/e1b12c/ffffff.png&text=Garlic+Bread+Bites",
    cost: 129,
    taxPercent: 12,
    categoryName: "Sides",
    stock: 26,
    addOns: [{ name: "Cheesy Dip", price: 28 }],
    combos: [],
  },
  {
    title: "Chocolate Brownie",
    description:
      "Dense, fudgy chocolate brownie with a rich cocoa flavor and soft center for dessert cravings.",
    image: "https://dummyimage.com/900x700/5d4037/ffffff.png&text=Chocolate+Brownie",
    cost: 119,
    taxPercent: 5,
    categoryName: "Desserts",
    stock: 24,
    addOns: [
      { name: "Hot Chocolate Sauce", price: 22 },
      { name: "Vanilla Scoop", price: 35 },
    ],
    combos: [],
  },
  {
    title: "Strawberry Sundae",
    description:
      "Creamy vanilla sundae layered with strawberry syrup and crunchy toppings for a cool sweet finish.",
    image: "https://dummyimage.com/900x700/e84393/ffffff.png&text=Strawberry+Sundae",
    cost: 139,
    taxPercent: 5,
    categoryName: "Desserts",
    stock: 20,
    addOns: [{ name: "Rainbow Sprinkles", price: 15 }],
    combos: [],
  },
  {
    title: "Caramel Custard Cup",
    description:
      "Smooth baked custard topped with glossy caramel. Light, elegant, and perfectly sweet.",
    image: "https://dummyimage.com/900x700/c67c3e/ffffff.png&text=Caramel+Custard+Cup",
    cost: 129,
    taxPercent: 5,
    categoryName: "Desserts",
    stock: 18,
    addOns: [{ name: "Salted Caramel Drizzle", price: 20 }],
    combos: [],
  },
  {
    title: "Paneer Tikka Burger",
    description:
      "Smoky paneer tikka patty with crunchy onions, mint mayo, and soft toasted buns for a bold vegetarian bite.",
    image: "https://dummyimage.com/900x700/e67e22/ffffff.png&text=Paneer+Tikka+Burger",
    cost: 239,
    taxPercent: 12,
    categoryName: "Burgers",
    stock: 34,
    addOns: [
      { name: "Tandoori Mayo", price: 22 },
      { name: "Cheese Slice", price: 25 },
    ],
    combos: [{ productTitle: "Iced Lemon Soda", discountPercent: 9 }],
  },
  {
    title: "Smoky BBQ Burger",
    description:
      "A smoky grilled burger layered with tangy barbecue sauce and crunchy lettuce for a savory punch.",
    image: "https://dummyimage.com/900x700/a84300/ffffff.png&text=Smoky+BBQ+Burger",
    cost: 259,
    taxPercent: 18,
    categoryName: "Burgers",
    stock: 29,
    addOns: [
      { name: "BBQ Drizzle", price: 20 },
      { name: "Onion Rings", price: 35 },
    ],
    combos: [{ productTitle: "Classic Fries", discountPercent: 10 }],
  },
  {
    title: "Zinger Tower Burger",
    description:
      "A stacked tower burger with crispy fillet, spicy sauce, and layered crunch for an extra-filling meal.",
    image: "https://dummyimage.com/900x700/b33771/ffffff.png&text=Zinger+Tower+Burger",
    cost: 309,
    taxPercent: 18,
    categoryName: "Burgers",
    stock: 22,
    addOns: [
      { name: "Double Patty", price: 70 },
      { name: "Cheese Sauce", price: 30 },
    ],
    combos: [{ productTitle: "Cold Coffee", discountPercent: 10 }],
  },
  {
    title: "Cold Coffee",
    description:
      "Chilled blended coffee with creamy texture and a smooth roasted aroma that pairs perfectly with burgers.",
    image: "https://dummyimage.com/900x700/8e5a3c/ffffff.png&text=Cold+Coffee",
    cost: 139,
    taxPercent: 5,
    categoryName: "Beverages",
    stock: 40,
    addOns: [
      { name: "Coffee Shot", price: 20 },
      { name: "Chocolate Syrup", price: 18 },
    ],
    combos: [],
  },
  {
    title: "Mango Smoothie",
    description:
      "A thick tropical mango smoothie made with ripe fruit and crushed ice for a naturally sweet cool-down.",
    image: "https://dummyimage.com/900x700/f39c12/ffffff.png&text=Mango+Smoothie",
    cost: 129,
    taxPercent: 5,
    categoryName: "Beverages",
    stock: 36,
    addOns: [
      { name: "Chia Seeds", price: 15 },
      { name: "Honey Boost", price: 18 },
    ],
    combos: [],
  },
  {
    title: "Orange Mojito",
    description:
      "Sparkling orange cooler with mint and citrus notes for a refreshing and fizzy sip.",
    image: "https://dummyimage.com/900x700/f6b93b/2d3436.png&text=Orange+Mojito",
    cost: 109,
    taxPercent: 5,
    categoryName: "Beverages",
    stock: 44,
    addOns: [{ name: "Mint Crush", price: 12 }],
    combos: [],
  },
  {
    title: "Onion Rings",
    description:
      "Crispy golden onion rings with a light crunchy coating and savory flavor in every bite.",
    image: "https://dummyimage.com/900x700/f7b731/ffffff.png&text=Onion+Rings",
    cost: 149,
    taxPercent: 12,
    categoryName: "Sides",
    stock: 31,
    addOns: [
      { name: "Spicy Dip", price: 20 },
      { name: "Cheese Dip", price: 25 },
    ],
    combos: [],
  },
  {
    title: "Potato Wedges",
    description:
      "Herb-seasoned potato wedges roasted to a crisp outside and fluffy center for hearty snacking.",
    image: "https://dummyimage.com/900x700/cc8e35/ffffff.png&text=Potato+Wedges",
    cost: 139,
    taxPercent: 12,
    categoryName: "Sides",
    stock: 27,
    addOns: [
      { name: "Garlic Mayo", price: 18 },
      { name: "Peri Peri", price: 15 },
    ],
    combos: [],
  },
  {
    title: "Cheese Corn Nuggets",
    description:
      "Crunchy bite-sized nuggets filled with gooey cheese and sweet corn for a perfect quick side.",
    image: "https://dummyimage.com/900x700/e58e26/ffffff.png&text=Cheese+Corn+Nuggets",
    cost: 159,
    taxPercent: 12,
    categoryName: "Sides",
    stock: 25,
    addOns: [{ name: "Chipotle Dip", price: 20 }],
    combos: [],
  },
  {
    title: "Vanilla Cupcake",
    description:
      "Soft vanilla cupcake topped with creamy frosting and colorful sprinkles for a classic sweet treat.",
    image: "https://dummyimage.com/900x700/f8c291/2d3436.png&text=Vanilla+Cupcake",
    cost: 99,
    taxPercent: 5,
    categoryName: "Desserts",
    stock: 30,
    addOns: [{ name: "Extra Frosting", price: 15 }],
    combos: [],
  },
  {
    title: "Blueberry Cheesecake Slice",
    description:
      "Creamy cheesecake slice layered with blueberry compote and buttery biscuit base for a rich finish.",
    image: "https://dummyimage.com/900x700/6c5ce7/ffffff.png&text=Blueberry+Cheesecake",
    cost: 189,
    taxPercent: 5,
    categoryName: "Desserts",
    stock: 19,
    addOns: [{ name: "Berry Sauce", price: 20 }],
    combos: [],
  },
  {
    title: "Choco Lava Cup",
    description:
      "Warm chocolate cake cup with a molten center that flows out on every spoonful.",
    image: "https://dummyimage.com/900x700/3d2b1f/ffffff.png&text=Choco+Lava+Cup",
    cost: 149,
    taxPercent: 5,
    categoryName: "Desserts",
    stock: 21,
    addOns: [{ name: "Vanilla Scoop", price: 35 }],
    combos: [],
  },
];

const userSeeds = [
  {
    name: "Demo Admin",
    email: "admin@retailportal.dev",
    password: "Admin@123",
    role: "admin",
  },
  {
    name: "Demo Customer",
    email: "customer@retailportal.dev",
    password: "Customer@123",
    role: "customer",
  },
];

const upsertCategories = async () => {
  const categoryMap = new Map();

  for (const seed of categorySeeds) {
    const category = await Category.findOneAndUpdate(
      { name: seed.name },
      {
        $set: {
          description: seed.description,
          logo: seed.logo,
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );

    categoryMap.set(seed.name, category);
  }

  return categoryMap;
};

const upsertProducts = async (categoryMap) => {
  const productMap = new Map();

  for (const seed of productSeeds) {
    const category = categoryMap.get(seed.categoryName);
    if (!category) {
      continue;
    }

    const product = await Product.findOneAndUpdate(
      { title: seed.title },
      {
        $set: {
          description: seed.description,
          image: seed.image,
          cost: seed.cost,
          taxPercent: seed.taxPercent,
          category: category._id,
          stock: seed.stock,
          isAvailable: seed.stock > 0,
          addOns: seed.addOns,
          combos: [],
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );

    productMap.set(seed.title, product);
  }

  for (const seed of productSeeds) {
    const currentProduct = productMap.get(seed.title);

    if (!currentProduct || !Array.isArray(seed.combos) || seed.combos.length === 0) {
      continue;
    }

    const combos = seed.combos
      .map((comboItem) => {
        const comboProduct = productMap.get(comboItem.productTitle);

        if (!comboProduct) {
          return null;
        }

        return {
          product: comboProduct._id,
          discountPercent: comboItem.discountPercent,
        };
      })
      .filter(Boolean);

    currentProduct.combos = combos;
    await currentProduct.save();
  }

  return productMap;
};

const upsertUsers = async () => {
  for (const seed of userSeeds) {
    const existingUser = await User.findOne({ email: seed.email });

    if (!existingUser) {
      await User.create(seed);
      continue;
    }

    if (existingUser.role !== seed.role) {
      existingUser.role = seed.role;
      await existingUser.save();
    }
  }
};

const runSeed = async () => {
  try {
    await connectDB();

    const categoryMap = await upsertCategories();
    await upsertProducts(categoryMap);
    await upsertUsers();

    const [categoryCount, productCount, userCount] = await Promise.all([
      Category.countDocuments(),
      Product.countDocuments(),
      User.countDocuments(),
    ]);

    console.log("Seed completed successfully.");
    console.log(`Categories in DB: ${categoryCount}`);
    console.log(`Products in DB: ${productCount}`);
    console.log(`Users in DB: ${userCount}`);
    console.log("Demo login credentials:");
    console.log("Admin    -> admin@retailportal.dev / Admin@123");
    console.log("Customer -> customer@retailportal.dev / Customer@123");
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

runSeed();
