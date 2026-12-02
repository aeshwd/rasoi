# Online Food Ordering Website (WhatsApp Checkout)
**Developed by SkylineSyntax Enterprises**

A static, mobile-first online food ordering website built purely with **HTML5, CSS3, and Vanilla JavaScript**. Zero backend, database, or recurring server fees required.

---

## 1. How to Change Business Information & WhatsApp Number
Open `js/config.js` and edit the `BUSINESS_CONFIG` object at the top of the file:
- **Business Name & Tagline:** Update `businessName` and `tagline`.
- **WhatsApp Order Number:** Update `whatsappNumber` using international format **without** `+` or spaces (e.g., `"919876543210"` for India).
- **Phone, Address & Hours:** Update `phoneDisplay`, `phoneDial`, `address`, `googleMapsLink`, and `businessHours`.
- **Delivery Rules:** Toggle `isDeliveryAvailable` or `isTakeawayAvailable` (`true`/`false`), and adjust `deliveryCharge`, `freeDeliveryAbove`, and `minimumOrderAmount`.

---

## 2. How to Add, Edit, or Remove Food Products
In `js/config.js`, locate the `MENU_ITEMS` array:
- **Edit Prices/Descriptions:** Modify `price` (numeric value in ₹) or `description`.
- **Mark Out of Stock:** Set `inStock: false` on any item to display an "Out of Stock" overlay and disable its Add to Cart button.
- **Veg / Non-Veg Badge:** Set `isVeg: true` for green dot or `isVeg: false` for red dot.
- **Add a New Dish:** Copy any existing `{ ... }` object block, give it a unique `id` (e.g., `"item-113"`), and save the file.

---

## 3. Deploying for Free on GitHub Pages
1. Create a new public repository on GitHub (e.g., `food-ordering-site`).
2. Upload all project files (`index.html`, `menu.html`, `cart.html`, `checkout.html`, `about.html`, `contact.html`, `404.html`, `css/`, and `js/`).
3. Go to **Repository Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Your live website URL will be generated automatically within 1–2 minutes.
