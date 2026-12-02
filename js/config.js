/**
 * ============================================================================
 * SKYLINESYNTAX ENTERPRISES - CENTRAL BUSINESS & MENU CONFIGURATION
 * ============================================================================
 * Edit this file to customize the entire website for your local food business.
 * No HTML modifications are required.
 */

const BUSINESS_CONFIG = {
  // 1. Brand Identity
  businessName: "Saffron & Skillet Kitchen",
  tagline: "Authentic Flavors, Freshly Crafted Daily",
  logoIcon: "🍲", // Emoji or path to image e.g., "assets/logo.png"
  establishedYear: "2024",

  // 2. Contact & WhatsApp Integration (CRITICAL: Include country code without '+')
  phoneDisplay: "+91 7626915690",
  phoneDial: "+917626915690",
  whatsappNumber: "917626915690", // Format: 91XXXXXXXXXX
  email: "orders@saffronandskillet.in",

  // 3. Location & Hours
  address: "Shop 14, Ground Floor, Central Market Plaza, Sector 18, Noida, UP 201301",
  googleMapsLink: "https://maps.google.com/?q=Sector+18+Noida",
  businessHours: [
    { days: "Monday – Friday", time: "10:00 AM – 10:30 PM" },
    { days: "Saturday – Sunday", time: "09:00 AM – 11:30 PM" }
  ],

  // 4. Ordering, Delivery & Takeaway Rules
  currencySymbol: "₹",
  isDeliveryAvailable: true,
  isTakeawayAvailable: true,
  deliveryCharge: 40,          // Set to 0 for free delivery
  freeDeliveryAbove: 499,      // Automatic free delivery threshold (set high to disable)
  minimumOrderAmount: 150,     // Minimum cart subtotal required for delivery
  estimatedPrepTime: "25 – 35 mins",
  serviceAreas: "Sector 18, Sector 15, Sector 16, Sector 27, Atta Market (Within 5 km)",

  // 5. Social Media Links (Leave empty "" to hide)
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    whatsappChannel: "https://wa.me/7626915690"
  },

  // 6. Agency Credit
  developerCredit: {
    name: "SkylineSyntax Enterprises",
    url: "#"
  }
};

/**
 * PROMOTIONS & SAMPLE OFFERS
 * Clearly labeled sample offers editable by the business owner.
 */
const PROMOTIONS_DATA = [
  {
    id: "promo-1",
    badge: "SAMPLE WEEKEND SPECIAL",
    title: "Flat 15% OFF on Orders ₹599+",
    description: "Sample offer: Enjoy 15% off your food subtotal on orders of ₹599 or more.",
    code: "FAMILY15",
    validTill: "Sample Offer • Min Order ₹599",
    type: "percent",
    value: 15,
    minSubtotal: 599,
    maxDiscount: 200
  },
  {
    id: "promo-2",
    badge: "SAMPLE MEAL DEAL",
    title: "Flat ₹40 OFF on Orders ₹199+",
    description: "Sample offer: Save ₹40 on meals and combos above ₹199.",
    code: "SAVE40",
    validTill: "Sample Offer • Min Order ₹199",
    type: "flat",
    value: 40,
    minSubtotal: 199,
    maxDiscount: 40
  },
  {
    id: "promo-3",
    badge: "FREE DELIVERY",
    title: "Zero Delivery Fee Above ₹499",
    description: "Sample offer: Automatic free delivery across serviceable areas above ₹499.",
    code: "AUTO-APPLIED",
    validTill: "Sample Offer • All Days",
    type: "none",
    value: 0,
    minSubtotal: 0,
    maxDiscount: 0
  }
];

/**
 * FOOD CATEGORIES
 * Add or remove categories here. Must match the 'category' field in MENU_ITEMS.
 */
const FOOD_CATEGORIES = [
  "All",
  "Breakfast",
  "Snacks",
  "Main Course",
  "Fast Food",
  "Beverages",
  "Desserts",
  "Special Items"
];

/**
 * COMPLETE FOOD MENU ARRAY
 * - id: Unique string/number
 * - isVeg: true (Green dot) | false (Red/Brown dot)
 * - inStock: true (Available) | false (Shows Out of Stock badge & disables button)
 * - isFeatured: true (Appears on Homepage Featured section)
 */
const MENU_ITEMS = [
  {
    id: "item-101",
    name: "Masala Paneer Bhurji & Pav",
    description: "Spiced scrambled cottage cheese sautéed with tomatoes, ginger, and coriander, served with 2 butter-toasted pav.",
    price: 140,
    category: "Breakfast",
    isVeg: true,
    inStock: true,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-102",
    name: "Aloo Paratha Platter (2 Pcs)",
    description: "Whole wheat flatbreads stuffed with spiced mashed potatoes, served with fresh curd, white butter, and tangy mango pickle.",
    price: 110,
    category: "Breakfast",
    isVeg: true,
    inStock: true,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-103",
    name: "Crispy Tandoori Momos (8 Pcs)",
    description: "Dumplings marinated in smoky tandoori spices, char-grilled and served with fiery red garlic chutney and mint dip.",
    price: 150,
    category: "Snacks",
    isVeg: true,
    inStock: true,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-104",
    name: "Chicken Tikka Skewers (6 Pcs)",
    description: "Boneless chicken chunks marinated overnight in yogurt and Kashmiri chili, roasted in a clay tandoor.",
    price: 260,
    category: "Snacks",
    isVeg: false,
    inStock: true,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-105",
    name: "Paneer Lababdar",
    description: "Soft paneer cubes simmered in a rich, creamy tomato-cashew gravy infused with fenugreek leaves and aromatic spices.",
    price: 240,
    category: "Main Course",
    isVeg: true,
    inStock: true,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-106",
    name: "Old Delhi Butter Chicken",
    description: "Tandoor-roasted chicken simmered in a velvety tomato, butter, and cream sauce with mild spices.",
    price: 310,
    category: "Main Course",
    isVeg: false,
    inStock: true,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-107",
    name: "24-Hour Slow-Cooked Dal Makhani",
    description: "Whole black lentils simmered overnight over slow embers with ginger, garlic, butter, and fresh cream.",
    price: 210,
    category: "Main Course",
    isVeg: true,
    inStock: true,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-108",
    name: "Loaded Peri-Peri Cheese Burger",
    description: "Crispy herb-spiced patty layered with melted cheddar, caramelized onions, jalapeños, and house peri-peri mayo.",
    price: 160,
    category: "Fast Food",
    isVeg: true,
    inStock: true,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-109",
    name: "Smoky Chicken Tikka Wrap",
    description: "Chargrilled chicken tikka, crunchy pickled onions, and mint yogurt wrapped inside a warm flaky roomali roti.",
    price: 180,
    category: "Fast Food",
    isVeg: false,
    inStock: false, // Example of Out of Stock item
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-110",
    name: "Royal Hyderabadi Dum Biryani",
    description: "Fragrant long-grain basmati rice layered with marinated chicken, saffron milk, fried onions, and mint, served with mirchi ka salan.",
    price: 290,
    category: "Special Items",
    isVeg: false,
    inStock: true,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-111",
    name: "Kesar Badam Mango Lassi",
    description: "Chilled churned yogurt smoothie blended with Alphonso mango pulp, saffron strands, and slivered almonds.",
    price: 95,
    category: "Beverages",
    isVeg: true,
    inStock: true,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "item-112",
    name: "Warm Gulab Jamun with Rabri",
    description: "Two soft khoya dumplings soaked in cardamom-rose syrup, topped with thick reduced saffron milk.",
    price: 120,
    category: "Desserts",
    isVeg: true,
    inStock: true,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1666190094762-259373f5b4a1?auto=format&fit=crop&w=800&q=80"
  }
];



