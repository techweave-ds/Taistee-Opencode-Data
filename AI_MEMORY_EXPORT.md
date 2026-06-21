# TAISTEE - AI-Powered QR Restaurant Ordering & Inventory Management System
## Complete Project Memory Export for AI Consumption

---

## METADATA
- **Project Name:** TAISTEE Restaurant System
- **Created:** May 19, 2026
- **Assistant:** opencode (opencode/deepseek-v4-flash-free)
- **Platform:** Windows (PowerShell 5.1)
- **Working Directory:** `C:\Users\Deepanshu.sharma\.local\share\opencode\worktree\d31c2170b39d899cf28a1d5457e4fe5083f23f9a\silent-moon`

---

## PROJECT OVERVIEW

A modern smart restaurant ordering system for small restaurants/food stalls like "TAISTEE". Replaces manual order taking and stock counting with a fully digital QR-based ordering workflow.

### Core Problems Being Solved
- Takes orders verbally → replaced by digital QR ordering
- Takes phone orders → replaced by digital ordering
- Uses mini thermal printer → supported via ESC/POS
- Manually counts inventory → automated stock deduction
- Doesn't know when stock will finish → low stock alerts
- Can't manage dine-in vs takeaway → digital order type selection
- Chaos during rush hours → streamlined digital workflow

### Tech Stack
- **Frontend:** React 18 + Vite + Tailwind CSS 3 + Framer Motion
- **Backend:** Node.js + Express
- **Database:** Firebase Firestore (preferred) OR Supabase
- **Hosting:** Vercel (frontend) + Render (backend)
- **Payments:** Razorpay UPI
- **Notifications:** WhatsApp + Email receipts
- **Printer:** ESC/POS thermal printer
- **Icons:** lucide-react
- **Toast:** react-hot-toast
- **Routing:** react-router-dom v6

---

## CURRENT PROJECT STATE (as of last session)

### What HAS BEEN Created

#### Configuration Layer
| File | Purpose |
|------|---------|
| `frontend/package.json` | Dependencies and scripts (react, vite, tailwind, framer-motion, etc.) |
| `frontend/vite.config.js` | Vite config with API proxy to backend on port 5000 |
| `frontend/tailwind.config.js` | Tailwind config with brand colors (orange/black/gray), animations, fonts |
| `frontend/postcss.config.js` | PostCSS for Tailwind |
| `frontend/index.html` | HTML entry with Inter font, viewport settings, theme-color |

#### Source Layer
| File | Lines | Purpose |
|------|-------|---------|
| `frontend/src/main.jsx` | 31 | React entry, BrowserRouter, Toaster setup |
| `frontend/src/index.css` | 94 | Tailwind directives, base styles, component classes (btn, card, badges) |
| `frontend/src/App.jsx` | 47 | Route definitions with all pages and layouts |

#### Context Providers
| File | Lines | Purpose |
|------|-------|---------|
| `frontend/src/context/CartContext.jsx` | 111 | Cart state, add/remove/update items, GST (5%), convenience fee (2%), localStorage persistence, order type & table number |
| `frontend/src/context/OrderContext.jsx` | 49 | Order creation, status management (pending/preparing/ready/completed) |

#### Components
| File | Lines | Purpose |
|------|-------|---------|
| `frontend/src/components/CustomerLayout.jsx` | 74 | Sticky header with TAISTEE branding, cart icon with badge, floating sticky cart button on home page |

#### Pages (Imports defined but FILES NOT YET CREATED)
The following pages are imported in App.jsx but do NOT exist yet:
- `src/pages/MenuPage.jsx` ❌
- `src/pages/CartPage.jsx` ❌
- `src/pages/CheckoutPage.jsx` ❌
- `src/pages/OrderSuccessPage.jsx` ❌
- `src/components/AdminLayout.jsx` ❌
- `src/pages/AdminDashboard.jsx` ❌
- `src/pages/InventoryPage.jsx` ❌
- `src/pages/MenuManagementPage.jsx` ❌
- `src/pages/KitchenDisplay.jsx` ❌

#### Backend
Nothing created yet (`backend/src/` is empty except for subdirectories).

---

## DESIGN SYSTEM

### Color Palette
```css
--brand-orange: #FF6B35;
--brand-orange-dark: #E55A2B;
--brand-black: #1A1A1A;
--brand-gray: #2D2D2D;
--brand-gray-light: #404040;
```

### Tailwind Component Classes
- `.btn-primary` - Orange filled button with scale animation
- `.btn-secondary` - Gray filled button
- `.card` - Rounded card with shadow on gray bg
- `.input-field` - Form input with focus ring
- `.badge`, `.badge-bestseller` (yellow), `.badge-recommended` (orange)
- `.veg-indicator` - Green dot indicator

### Animations (Framer Motion + Tailwind keyframes)
- `slide-up`, `slide-down`, `fade-in`, `pulse-soft`

### UI Conventions
- Dark theme throughout (black background)
- Rounded corners (xl, 2xl)
- Sticky headers
- Sticky floating cart button at bottom
- Max content width: `max-w-lg` (mobile-first)
- Bottom padding `pb-20` for safe area

---

## DATA MODELS (To Be Implemented)

### Menu Item Model
```js
{
  id: string,
  name: string,
  description: string,
  price: number,
  category: 'Tandoor' | 'Spring Rolls' | 'Momos' | 'Shakes' | 'Drinks',
  image: string (URL),
  isVeg: boolean,
  isBestseller: boolean,
  isRecommended: boolean,
  tags: string[],
  ingredients: [{ ingredientId: string, quantity: number }],
  available: boolean
}
```

### Ingredient Model
```js
{
  id: string,
  name: string,
  unit: string (g, ml, pcs),
  currentStock: number,
  minStockLevel: number,
  costPerUnit: number
}
```

### Order Model
```js
{
  id: string (ORD + timestamp),
  items: [{ itemId, name, quantity, price, specialInstructions }],
  orderType: 'dine-in' | 'takeaway',
  tableNumber: string | null,
  paymentMethod: 'razorpay' | 'cod',
  paymentStatus: 'pending' | 'paid',
  subtotal: number,
  gst: number,
  convenienceFee: number,
  total: number,
  status: 'pending' | 'preparing' | 'ready' | 'completed',
  customerInfo: { name?, phone?, email? },
  createdAt: ISO string,
  completedAt: ISO string | null
}
```

---

## ROUTING MAP

| Path | Component | Access |
|------|-----------|--------|
| `/` | MenuPage | Customer |
| `/order` | MenuPage | Customer |
| `/order/:tableId` | MenuPage (with table context) | Customer |
| `/cart` | CartPage | Customer |
| `/checkout` | CheckoutPage | Customer |
| `/order-success/:orderId` | OrderSuccessPage | Customer |
| `/admin` | AdminDashboard | Owner |
| `/admin/inventory` | InventoryPage | Owner |
| `/admin/menu` | MenuManagementPage | Owner |
| `/admin/orders` | AdminOrdersPage | Owner |
| `/kitchen` | KitchenDisplay | Kitchen Staff |

---

## MENU ITEMS (from user requirements)

### Categories
1. **Tandoor**
   - Paneer Tikka
   - Paneer Malai Tikka
   - Soya Chaap Masala
   - Soya Chaap Malai
   - Rumali Roti

2. **Spring Rolls**
   - Veg Spring Roll
   - Veg Crunchy Spring Roll

3. **Momos**
   - Veg Momos Steamed
   - Veg Momos Fried
   - Veg Momos Crunchy
   - Veg Momos Tandoori
   - Paneer Momos (variants)

4. **Shakes**
   - (Various shakes to be defined)

5. **Drinks**
   - (Various drinks to be defined)

---

## COMPLETE CONVERSATION LOG

### Session 1: Project Initialization

**User:** Provided comprehensive project spec document for "AI-Powered QR Restaurant Ordering & Inventory Management System" with detailed requirements across 10+ sections.

**Assistant:** Explored codebase → Found only empty git repo with unrelated Python project. Created full project plan with todowrite.

**User:** Asked "how to run this"

**Assistant:** Checked for Node.js → Not installed. Provided installation instructions (winget + manual download options).

**User:** "yes do it" (continue building while Node.js installs)

**Assistant:** Created folder structure, then built:
- All config files (package.json, vite.config, tailwind.config, postcss)
- index.html and main.jsx entry point
- index.css with full design system
- App.jsx with routing for all pages
- CartContext (persistent, localStorage, GST/fee calculations)
- OrderContext (order lifecycle)
- CustomerLayout (header, cart badge, sticky bottom cart)

**User:** "how to run setup in VS Code"

**Assistant:** Verified Node.js still not installed → Provided VS Code-specific install instructions.

**User:** "Can you export the history of this chat such that it can be utilized for memory building in other AI apps"

**Assistant:** Created this comprehensive memory export.

---

## ENVIRONMENT SETUP INSTRUCTIONS

```powershell
# 1. Install Node.js (in VS Code terminal)
winget install OpenJS.NodeJS.LTS
# Restart VS Code after install

# 2. Verify
node --version
npm --version

# 3. Install frontend deps
cd frontend
npm install

# 4. Run dev server
npm run dev
# Opens at http://localhost:5173
```

---

## WHAT NEEDS TO BE BUILT NEXT (Priority Order)

### High Priority (Customer-Facing)
1. **MenuPage.jsx** - Menu grid with categories, item cards, add-to-cart, veg indicator, badges, animations
2. **CartPage.jsx** - Cart items list, quantity controls, special instructions, price breakdown, order type selector
3. **CheckoutPage.jsx** - Customer info form, payment method selection, place order
4. **OrderSuccessPage.jsx** - Order confirmation, receipt display, WhatsApp/email share

### High Priority (Admin & Kitchen)
5. **AdminLayout.jsx** - Admin sidebar/nav, responsive layout
6. **AdminDashboard.jsx** - Stats cards, charts, recent orders, low stock alerts
7. **InventoryPage.jsx** - CRUD ingredients, stock levels, low stock indicators
8. **MenuManagementPage.jsx** - Enable/disable items, add/remove, edit prices
9. **KitchenDisplay.jsx** - Real-time order queue, status management, sound alerts

### Medium Priority
10. **Menu Data File** - `src/utils/menuData.js` with full menu items, categories, ingredients
11. **Inventory Data File** - `src/utils/inventoryData.js` with ingredient definitions and stock levels

### Backend (Node/Express)
12. `backend/package.json` - Express, cors, firebase-admin, etc.
13. `backend/src/index.js` - Express server entry
14. `backend/src/config/firebase.js` - Firebase admin init
15. `backend/src/routes/` - API routes (menu, orders, inventory, payments)
16. `backend/src/controllers/` - Business logic for each route

### Integrations
17. Razorpay payment handler
18. WhatsApp notification service (Twilio or WhatsApp Business API)
19. Email receipt (Nodemailer or SendGrid)
20. ESC/POS thermal printer formatting utility

---

## KNOWN DECISIONS & RULES

### Architecture Decisions
1. **Monorepo** with separate `frontend/` and `backend/` directories
2. **Vite** for frontend build (not CRA)
3. **localStorage** for cart persistence (server sync later)
4. **Firebase Firestore** preferred over Supabase
5. **Vercel** for frontend, **Render** for backend hosting
6. **Mobile-first** with `max-w-lg` constraint

### UI/UX Rules
1. Dark theme only (no light mode toggle)
2. Orange (#FF6B35) as primary CTA color
3. All cards rounded (xl-2xl)
4. Framer Motion for all animations
5. Toast notifications for all user actions
6. Floating sticky cart button at bottom when items present
7. Inter font family throughout

### Business Rules
1. GST = 5% of subtotal
2. Convenience fee = 2% of subtotal
3. Order ID format: `ORD${timestamp}`
4. Order flow: Cart → OrderType → Checkout → Payment → Success

---

## FILE MANIFEST (Complete)

```
silent-moon/
├── AI_MEMORY_EXPORT.md                   ← THIS FILE
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── index.css
│       ├── App.jsx
│       ├── components/
│       │   └── CustomerLayout.jsx
│       ├── context/
│       │   ├── CartContext.jsx
│       │   └── OrderContext.jsx
│       ├── pages/          ← (empty - needs filling)
│       ├── hooks/          ← (empty)
│       ├── utils/          ← (empty)
│       └── assets/         ← (empty)
├── backend/
│   └── src/
│       ├── routes/         ← (empty)
│       ├── controllers/    ← (empty)
│       ├── models/         ← (empty)
│       ├── middleware/     ← (empty)
│       └── config/         ← (empty)
└── Downloads/              ← (unrelated, ignore)
```

---

## RECOMMENDED NEXT STEPS FOR AN AI CONTINUING THIS

1. **Create menu data first** - define all menu items with prices, categories, images (placeholders), veg status, tags
2. **Build MenuPage** - category filter tabs, item grid, add-to-cart flow, AI recommendation section
3. **Build CartPage** - item list with quantity +/-, special instructions input, price breakdown, order type toggle (dine-in/takeaway)
4. **Build CheckoutPage** - customer info form, payment selection, place order button
5. **Build OrderSuccessPage** - success animation, order summary, receipt sharing buttons
6. **Initialize backend** with Express server and Firebase setup
7. **Build admin dashboard** with stats, charts, order management
8. **Build kitchen display** with real-time order queue and status workflow
9. **Add inventory system** with stock deduction on order placement
10. **Integrate Razorpay** for UPI payments
11. **Add WhatsApp/email notifications**
12. **Add ESC/POS printer support**
