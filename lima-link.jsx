import { useState, useEffect, useRef } from "react";

const COLORS = {
  leaf: "#2D6A4F",
  leafLight: "#40916C",
  leafDark: "#1B4332",
  gold: "#D4A017",
  goldLight: "#F4C430",
  earth: "#8B4513",
  cream: "#FEFAE0",
  sage: "#B7E4C7",
  orange: "#E76F51",
  sky: "#74C0FC",
};

const PRODUCTS = [
  { id: 1, name: "Tomatoes", category: "Vegetables", farmer: "Wanjiku Farms", county: "Kirinyaga", qty: "500 kg", price: "KES 45/kg", grade: "Grade A", harvest: "2 days ago", organic: true, img: "https://unsplash.com/photos/red-tomatoes-on-brown-wooden-table-eb26eV-ys_k", rating: 4.8, cold: true },
  { id: 2, name: "Maize (Dry)", category: "Cereals", farmer: "Kipchoge Grains", county: "Uasin Gishu", qty: "5 tons", price: "KES 38/kg", grade: "Grade A", harvest: "1 week ago", organic: false, img: "https://unsplash.com/photos/green-corn-plant-Q_MJjEN14uk", rating: 4.9, cold: false },
  { id: 3, name: "French Beans", category: "Vegetables", farmer: "Ndegwa Export Farm", county: "Nyandarua", qty: "200 kg", price: "KES 120/kg", grade: "Export", harvest: "Today", organic: true, img: "https://unsplash.com/photos/green-fruits-dmSaT2nCAPQ", rating: 4.7, cold: true },
  { id: 4, name: "Potatoes", category: "Tubers", farmer: "Mwangi Cooperative", county: "Meru", qty: "2 tons", price: "KES 22/kg", grade: "Grade B", harvest: "3 days ago", organic: false, img: "https://unsplash.com/photos/a-pile-of-potatoes-with-dirt-on-them-O9p8KIv39gA", rating: 4.5, cold: false },
  { id: 5, name: "Avocado Hass", category: "Fruits", farmer: "Njeri Orchards", county: "Murang'a", qty: "800 kg", price: "KES 65/kg", grade: "Export", harvest: "Today", organic: true, img: "https://unsplash.com/photos/green-and-brown-fruit-on-black-and-brown-fruits-Utnc4nbYFKo", rating: 4.9, cold: true },
  { id: 6, name: "Red Onions", category: "Vegetables", farmer: "Omondi Fields", county: "Kisumu", qty: "1 ton", price: "KES 55/kg", grade: "Grade A", harvest: "4 days ago", organic: false, img: "https://unsplash.com/photos/red-onion-on-brown-wooden-table-D9h2-RxM1rE", rating: 4.6, cold: false },
  { id: 7, name: "Pineapple", category: "Fruits", farmer: "Coastal Fruits Ltd", county: "Kilifi", qty: "300 units", price: "KES 80/unit", grade: "Grade A", harvest: "2 days ago", organic: true, img: "https://unsplash.com/photos/orange-and-green-pineapple-fruits-ZS_RypKo9sk", rating: 4.8, cold: false },
  { id: 8, name: "Beans (Rosecoco)", category: "Legumes", farmer: "Kamau Seeds", county: "Embu", qty: "1.5 tons", price: "KES 95/kg", grade: "Grade A", harvest: "1 week ago", organic: false, img: "https://unsplash.com/photos/assorted-colored-bean-lot-t4X660oKiYs", rating: 4.7, cold: false },
  { id: 9, name: "Spinach", category: "Vegetables", farmer: "Mama Mboga Collective", county: "Nakuru", qty: "150 kg", price: "KES 35/kg", grade: "Grade A", harvest: "Today", organic: true, img: "https://unsplash.com/photos/green-leaves-in-close-up-photography-At_XGKqg9Sk", rating: 4.6, cold: true },
];

const CATEGORIES = ["All", "Vegetables", "Cereals", "Fruits", "Legumes", "Tubers"];

const STATS = [
  { label: "Active Farmers", value: "12,847", icon: "👨‍🌾", trend: "+18%" },
  { label: "Verified Buyers", value: "3,291", icon: "🏢", trend: "+24%" },
  { label: "Tons Traded", value: "84,500", icon: "⚖️", trend: "+31%" },
  { label: "Farmer Income ↑", value: "47%", icon: "📈", trend: "vs middlemen" },
];

const COLD_STORAGE = [
  { name: "Nairobi Cold Hub", location: "Embakasi", capacity: 85, temp: "2-4°C", available: "42 tons", fee: "KES 15/kg/day" },
  { name: "Nakuru AgriStore", location: "Nakuru Town", capacity: 60, temp: "1-3°C", available: "28 tons", fee: "KES 12/kg/day" },
  { name: "Kisumu Cool Centre", location: "Kisumu CBD", capacity: 40, temp: "3-5°C", available: "15 tons", fee: "KES 10/kg/day" },
];

const MARKET_PRICES = [
  { item: "Tomatoes", today: 45, week: 42, change: "+7.1%" },
  { item: "Maize", today: 38, week: 40, change: "-5.0%" },
  { item: "Avocado", today: 65, week: 58, change: "+12.1%" },
  { item: "Potatoes", today: 22, week: 25, change: "-12.0%" },
  { item: "Beans", today: 95, week: 88, change: "+8.0%" },
];

const ORDERS = [
  { id: "LL-2024-001", product: "Tomatoes 200kg", buyer: "Naivas Supermarket", amount: "KES 9,000", status: "In Transit", date: "Today" },
  { id: "LL-2024-002", product: "Avocado 150kg", buyer: "Carrefour Kenya", amount: "KES 9,750", status: "Delivered", date: "Yesterday" },
  { id: "LL-2024-003", product: "French Beans 80kg", buyer: "Kenya Airways Catering", amount: "KES 9,600", status: "Processing", date: "2 days ago" },
];

const WALLET = { available: 34200, pending: 12500, total: 46700 };

const TESTIMONIALS = [
  { name: "Grace Wanjiku", role: "Tomato Farmer, Kirinyaga", quote: "Before Lima Link, I sold to brokers at KES 20/kg. Now I get KES 45 directly from supermarkets. My income doubled.", avatar: "GW" },
  { name: "Ahmed Hassan", role: "Hotel Procurement, Nairobi", quote: "We source 100% of our vegetables through Lima Link. Consistent quality, transparent pricing, and reliable delivery.", avatar: "AH" },
  { name: "Mary Akinyi", role: "Farmer Cooperative Chair, Kisumu", quote: "Our cooperative of 120 farmers has connected to export markets we never imagined. Lima Link changed everything.", avatar: "MA" },
];

export default function LimaLink() {
  const [view, setView] = useState("home");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [userType, setUserType] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [priceFilter, setPriceFilter] = useState([0, 200]);
  const [organicOnly, setOrganicOnly] = useState(false);
  const [notification, setNotification] = useState(null);

  const filtered = PRODUCTS.filter(p => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.county.toLowerCase().includes(search.toLowerCase());
    const price = parseInt(p.price.replace(/[^0-9]/g, ""));
    const matchPrice = price >= priceFilter[0] && price <= priceFilter[1];
    const matchOrganic = !organicOnly || p.organic;
    return matchCat && matchSearch && matchPrice && matchOrganic;
  });

  const addToCart = (product) => {
    setCart(c => {
      const exists = c.find(i => i.id === product.id);
      if (exists) return c.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { ...product, qty: 1 }];
    });
    showNotif(`${product.name} added to cart`);
  };

  const showNotif = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const cartTotal = cart.reduce((sum, i) => sum + parseInt(i.price.replace(/[^0-9]/g, "")) * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  if (!userType) return <OnboardScreen onSelect={setUserType} />;

  return (
    <div style={{ fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif", background: "#F8FAF5", minHeight: "100vh", color: "#1a1a1a" }}>
      {/* Notification */}
      {notification && (
        <div style={{ position: "fixed", top: 16, right: 16, background: COLORS.leaf, color: "#fff", padding: "10px 20px", borderRadius: 24, fontSize: 13, fontWeight: 500, zIndex: 9999, boxShadow: "0 4px 16px rgba(45,106,79,0.3)", animation: "fadeIn 0.2s ease" }}>
          ✓ {notification}
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .product-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(45,106,79,0.15) !important; }
        .product-card { transition: all 0.25s ease; }
        .nav-btn:hover { background: rgba(45,106,79,0.08) !important; }
        .category-pill:hover { background: ${COLORS.leaf} !important; color: #fff !important; }
        .btn-primary:hover { background: ${COLORS.leafDark} !important; transform: translateY(-1px); }
        .btn-primary { transition: all 0.2s ease; }
        .stat-card:hover { transform: translateY(-3px); }
        .stat-card { transition: all 0.2s ease; }
      `}</style>

      {/* Top Bar */}
      <div style={{ background: COLORS.leafDark, color: "#fff", fontSize: 12, padding: "4px 20px", display: "flex", justifyContent: "space-between" }}>
        <span>🌍 Serving all 47 Counties in Kenya</span>
        <span>📞 Helpline: 0800-LIMA-LINK (Free)</span>
      </div>

      {/* Header */}
      <header style={{ background: "#fff", borderBottom: "1px solid #e8f0e8", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "12px 0" }}>
            {/* Logo */}
            <div onClick={() => setView("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${COLORS.leaf}, ${COLORS.leafLight})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🌱</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 20, color: COLORS.leafDark, letterSpacing: "-0.5px", lineHeight: 1 }}>Lima Link</div>
                <div style={{ fontSize: 10, color: COLORS.leafLight, fontWeight: 500, letterSpacing: "0.5px" }}>AGRI MARKETPLACE</div>
              </div>
            </div>

            {/* Search */}
            <div style={{ flex: 1, position: "relative" }}>
              <input
                value={search}
                onChange={e => { setSearch(e.target.value); setView("market"); }}
                placeholder="Search produce, farmers, counties..."
                style={{ width: "100%", padding: "10px 16px 10px 44px", border: `2px solid ${COLORS.sage}`, borderRadius: 25, fontSize: 14, outline: "none", background: "#f9fdf9", boxSizing: "border-box" }}
              />
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>🔍</span>
            </div>

            {/* Nav */}
            <nav style={{ display: "flex", gap: 4 }}>
              {[
                { id: "home", label: "Home", icon: "🏠" },
                { id: "market", label: "Market", icon: "🛒" },
                { id: "storage", label: "Cold Storage", icon: "❄️" },
                { id: "prices", label: "Prices", icon: "📊" },
                { id: userType === "farmer" ? "farmer-dash" : "buyer-dash", label: "Dashboard", icon: "📋" },
              ].map(n => (
                <button key={n.id} className="nav-btn" onClick={() => setView(n.id)} style={{ padding: "8px 12px", border: "none", background: view === n.id ? `${COLORS.sage}` : "transparent", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: view === n.id ? 600 : 400, color: view === n.id ? COLORS.leafDark : "#555", display: "flex", alignItems: "center", gap: 5 }}>
                  <span>{n.icon}</span><span>{n.label}</span>
                </button>
              ))}
            </nav>

            {/* Cart */}
            <button onClick={() => setShowCart(!showCart)} style={{ position: "relative", background: COLORS.leaf, color: "#fff", border: "none", borderRadius: 10, padding: "10px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: 14 }}>
              🛒 Cart
              {cartCount > 0 && <span style={{ background: COLORS.orange, borderRadius: "50%", minWidth: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, padding: "0 4px" }}>{cartCount}</span>}
            </button>

            <div style={{ background: "#f0f7f0", borderRadius: 8, padding: "6px 12px", fontSize: 12, color: COLORS.leafDark, fontWeight: 600 }}>
              {userType === "farmer" ? "👨‍🌾 Farmer" : userType === "buyer" ? "🏢 Buyer" : "⚙️ Admin"}
            </div>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      {showCart && (
        <div style={{ position: "fixed", right: 0, top: 0, bottom: 0, width: 360, background: "#fff", zIndex: 200, boxShadow: "-8px 0 32px rgba(0,0,0,0.15)", overflowY: "auto" }}>
          <CartDrawer cart={cart} setCart={setCart} total={cartTotal} onClose={() => setShowCart(false)} showNotif={showNotif} />
        </div>
      )}

      {/* Product Modal */}
      {selectedProduct && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} addToCart={addToCart} />
        </div>
      )}

      {/* Main Content */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 60px" }}>
        {view === "home" && <HomeView setView={setView} addToCart={addToCart} setSelectedProduct={setSelectedProduct} />}
        {view === "market" && <MarketView products={filtered} categories={CATEGORIES} category={category} setCategory={setCategory} search={search} setSearch={setSearch} priceFilter={priceFilter} setPriceFilter={setPriceFilter} organicOnly={organicOnly} setOrganicOnly={setOrganicOnly} addToCart={addToCart} setSelectedProduct={setSelectedProduct} />}
        {view === "storage" && <StorageView />}
        {view === "prices" && <PricesView />}
        {view === "farmer-dash" && <FarmerDashboard orders={ORDERS} wallet={WALLET} />}
        {view === "buyer-dash" && <BuyerDashboard />}
      </main>
    </div>
  );
}

function OnboardScreen({ onSelect }) {
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${COLORS.leafDark} 0%, ${COLORS.leaf} 50%, ${COLORS.leafLight} 100%)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Trebuchet MS', sans-serif" }}>
      <div style={{ textAlign: "center", color: "#fff", maxWidth: 700, padding: 40 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🌱</div>
        <h1 style={{ fontSize: 52, fontWeight: 800, margin: "0 0 8px", letterSpacing: "-2px" }}>Lima Link</h1>
        <p style={{ fontSize: 20, opacity: 0.85, marginBottom: 8, fontWeight: 300 }}>Africa's Agritech Marketplace</p>
        <p style={{ fontSize: 14, opacity: 0.65, marginBottom: 48 }}>Connecting smallholder farmers directly to verified buyers</p>
        <p style={{ fontSize: 16, marginBottom: 24, opacity: 0.9, fontWeight: 500 }}>I am a...</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { type: "farmer", icon: "👨‍🌾", title: "Farmer", desc: "Sell your produce directly to buyers" },
            { type: "buyer", icon: "🏢", title: "Buyer", desc: "Source fresh produce from verified farms" },
            { type: "admin", icon: "⚙️", title: "Admin", desc: "Manage the Lima Link platform" },
          ].map(u => (
            <button key={u.type} onClick={() => onSelect(u.type)} style={{ background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.3)", borderRadius: 20, padding: "24px 32px", cursor: "pointer", color: "#fff", textAlign: "center", transition: "all 0.3s", minWidth: 180, backdropFilter: "blur(10px)" }}
              onMouseOver={e => { e.currentTarget.style.background = "rgba(255,255,255,0.22)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{u.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{u.title}</div>
              <div style={{ fontSize: 12, opacity: 0.75 }}>{u.desc}</div>
            </button>
          ))}
        </div>
        <p style={{ fontSize: 12, opacity: 0.5, marginTop: 40 }}>Trusted by 12,847 farmers across Kenya</p>
      </div>
    </div>
  );
}

function HomeView({ setView, addToCart, setSelectedProduct }) {
  return (
    <div>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.leafDark} 0%, ${COLORS.leaf} 60%, ${COLORS.leafLight} 100%)`, borderRadius: "0 0 32px 32px", padding: "56px 48px", marginBottom: 40, position: "relative", overflow: "hidden", color: "#fff" }}>
        <div style={{ position: "absolute", right: 40, top: 20, fontSize: 120, opacity: 0.08 }}>🌾</div>
        <div style={{ position: "absolute", right: 200, bottom: -20, fontSize: 80, opacity: 0.06 }}>🥬</div>
        <div style={{ maxWidth: 600 }}>
          <div style={{ background: "rgba(255,255,255,0.15)", display: "inline-block", borderRadius: 20, padding: "4px 16px", fontSize: 13, marginBottom: 16, fontWeight: 500 }}>🇰🇪 Kenya's #1 Agri Marketplace</div>
          <h1 style={{ fontSize: 42, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.15, letterSpacing: "-1.5px" }}>Farm to Market,<br />Without the Middleman</h1>
          <p style={{ fontSize: 17, opacity: 0.85, marginBottom: 32, lineHeight: 1.6, fontWeight: 300 }}>Connect directly with verified buyers. Get fair prices. Reduce post-harvest losses with integrated cold storage.</p>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => setView("market")} className="btn-primary" style={{ background: COLORS.gold, color: COLORS.leafDark, border: "none", borderRadius: 12, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
              Browse Marketplace →
            </button>
            <button style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "2px solid rgba(255,255,255,0.4)", borderRadius: 12, padding: "14px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
              How It Works
            </button>
          </div>
        </div>
        <div style={{ marginTop: 40, display: "flex", gap: 24, flexWrap: "wrap" }}>
          {STATS.map(s => (
            <div key={s.label} className="stat-card" style={{ background: "rgba(255,255,255,0.12)", borderRadius: 14, padding: "16px 24px", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", minWidth: 140 }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{s.value}</div>
              <div style={{ fontSize: 12, opacity: 0.75 }}>{s.label}</div>
              <div style={{ fontSize: 11, color: COLORS.goldLight, marginTop: 2, fontWeight: 600 }}>{s.trend}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.leafDark, marginBottom: 20 }}>Browse by Category</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12 }}>
          {[
            { name: "Vegetables", icon: "🥦", count: 284, color: "#E8F5E9" },
            { name: "Cereals", icon: "🌾", count: 156, color: "#FFF8E1" },
            { name: "Fruits", icon: "🍊", count: 198, color: "#FFF3E0" },
            { name: "Legumes", icon: "🫘", count: 89, color: "#E3F2FD" },
            { name: "Tubers", icon: "🥔", count: 67, color: "#FCE4EC" },
            { name: "Dairy", icon: "🥛", count: 45, color: "#F3E5F5" },
          ].map(cat => (
            <button key={cat.name} onClick={() => { setView("market"); }} style={{ background: cat.color, border: `1px solid ${COLORS.sage}`, borderRadius: 16, padding: "20px 12px", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseOut={e => e.currentTarget.style.transform = "none"}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{cat.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.leafDark }}>{cat.name}</div>
              <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{cat.count} listings</div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.leafDark, margin: 0 }}>Fresh Today</h2>
          <button onClick={() => setView("market")} style={{ background: "none", border: "none", color: COLORS.leaf, fontWeight: 600, cursor: "pointer", fontSize: 14 }}>View all →</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {PRODUCTS.filter(p => p.harvest === "Today" || p.harvest === "2 days ago").slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} setSelectedProduct={setSelectedProduct} />
          ))}
        </div>
      </div>

      {/* Market Intelligence Banner */}
      <div style={{ background: `linear-gradient(135deg, #FFF8E7, #FFF3D0)`, border: `1px solid ${COLORS.gold}40`, borderRadius: 20, padding: 32, marginBottom: 40, display: "flex", gap: 40, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: COLORS.leafDark, margin: "0 0 8px" }}>📊 Today's Market Prices</h3>
          <p style={{ color: "#666", marginBottom: 16, fontSize: 14 }}>Real-time price intelligence from 47 counties</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {MARKET_PRICES.slice(0, 3).map(p => (
              <div key={p.item} style={{ background: "#fff", borderRadius: 10, padding: "10px 16px", border: "1px solid #eee" }}>
                <div style={{ fontSize: 12, color: "#888" }}>{p.item}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.leafDark }}>KES {p.today}</div>
                <div style={{ fontSize: 12, color: p.change.startsWith("+") ? "#2D6A4F" : "#E63946", fontWeight: 600 }}>{p.change}</div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => setView("prices")} className="btn-primary" style={{ background: COLORS.gold, color: COLORS.leafDark, border: "none", borderRadius: 12, padding: "14px 24px", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", fontSize: 14 }}>
          Full Price Report →
        </button>
      </div>

      {/* Cold Storage CTA */}
      <div style={{ background: `linear-gradient(135deg, #E8F4FD, #D0EBFF)`, borderRadius: 20, padding: 32, marginBottom: 40, display: "flex", gap: 32, alignItems: "center" }}>
        <div style={{ fontSize: 64 }}>❄️</div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#1B4F72", margin: "0 0 8px" }}>Reduce Post-Harvest Losses by 60%</h3>
          <p style={{ color: "#444", marginBottom: 16, fontSize: 14 }}>Access affordable cold storage facilities near you. Book storage, track inventory, and get expiry alerts.</p>
          <button onClick={() => setView("storage")} style={{ background: COLORS.sky, color: "#1B4F72", border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
            Find Cold Storage →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, minWidth: 200 }}>
          {[["85%", "Capacity available"], ["24/7", "Temperature monitoring"], ["15", "Facilities nationwide"], ["KES 10", "Starting price/kg/day"]].map(([val, lbl]) => (
            <div key={lbl} style={{ background: "#fff", borderRadius: 10, padding: "12px", textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.leaf }}>{val}</div>
              <div style={{ fontSize: 10, color: "#888" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.leafDark, marginBottom: 20 }}>Farmers & Buyers Love Lima Link</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}`, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div style={{ color: COLORS.gold, fontSize: 24, marginBottom: 12 }}>★★★★★</div>
              <p style={{ fontSize: 14, color: "#444", lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>"{t.quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 40, height: 40, background: COLORS.sage, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: COLORS.leafDark }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.leafDark }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product: p, addToCart, setSelectedProduct }) {
  return (
    <div className="product-card" style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${COLORS.sage}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", cursor: "pointer" }} onClick={() => setSelectedProduct(p)}>
      <div style={{ background: `linear-gradient(135deg, #E8F5E9, #C8E6C9)`, padding: "28px 20px", textAlign: "center", position: "relative" }}>
        <div style={{ fontSize: 52 }}>{p.img}</div>
        {p.organic && <div style={{ position: "absolute", top: 8, left: 8, background: COLORS.leaf, color: "#fff", fontSize: 10, fontWeight: 600, borderRadius: 12, padding: "2px 8px" }}>🌿 Organic</div>}
        {p.cold && <div style={{ position: "absolute", top: 8, right: 8, background: "#74C0FC", color: "#fff", fontSize: 10, fontWeight: 600, borderRadius: 12, padding: "2px 8px" }}>❄️ Cold</div>}
        <div style={{ position: "absolute", bottom: 8, right: 8, background: "#fff", color: COLORS.gold, fontSize: 11, fontWeight: 700, borderRadius: 8, padding: "2px 6px", border: `1px solid ${COLORS.gold}30` }}>★ {p.rating}</div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontSize: 11, color: COLORS.leaf, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>{p.category}</div>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.leafDark, margin: "0 0 4px" }}>{p.name}</h3>
        <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>by {p.farmer} · {p.county}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.leaf }}>{p.price}</div>
            <div style={{ fontSize: 11, color: "#aaa" }}>{p.qty} available</div>
          </div>
          <div style={{ background: "#f0f7f0", borderRadius: 8, padding: "4px 8px", fontSize: 11, color: COLORS.leafDark, fontWeight: 600 }}>{p.grade}</div>
        </div>
        <button className="btn-primary" onClick={e => { e.stopPropagation(); addToCart(p); }} style={{ width: "100%", background: COLORS.leaf, color: "#fff", border: "none", borderRadius: 10, padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

function MarketView({ products, categories, category, setCategory, search, setSearch, priceFilter, setPriceFilter, organicOnly, setOrganicOnly, addToCart, setSelectedProduct }) {
  return (
    <div style={{ display: "flex", gap: 24, paddingTop: 24 }}>
      {/* Sidebar Filters */}
      <div style={{ width: 220, flexShrink: 0 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 20, border: `1px solid ${COLORS.sage}`, position: "sticky", top: 80 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.leafDark, margin: "0 0 16px" }}>Filter Produce</h3>
          
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#666", marginBottom: 10 }}>Category</div>
            {categories.map(c => (
              <button key={c} className="category-pill" onClick={() => setCategory(c)} style={{ display: "block", width: "100%", textAlign: "left", background: category === c ? COLORS.leaf : "transparent", color: category === c ? "#fff" : "#555", border: "none", borderRadius: 8, padding: "8px 12px", cursor: "pointer", fontSize: 13, marginBottom: 4, fontWeight: category === c ? 600 : 400, transition: "all 0.2s" }}>
                {c}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#666", marginBottom: 10 }}>Max Price (KES/kg)</div>
            <input type="range" min={0} max={200} value={priceFilter[1]} onChange={e => setPriceFilter([0, +e.target.value])} style={{ width: "100%" }} />
            <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>Up to KES {priceFilter[1]}/kg</div>
          </div>

          <div>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <input type="checkbox" checked={organicOnly} onChange={e => setOrganicOnly(e.target.checked)} style={{ width: 16, height: 16, accentColor: COLORS.leaf }} />
              <span style={{ fontSize: 13, color: "#555" }}>🌿 Organic only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: COLORS.leafDark, margin: 0 }}>
            {products.length} listings {category !== "All" ? `· ${category}` : ""}{search ? ` · "${search}"` : ""}
          </h2>
          <select style={{ border: `1px solid ${COLORS.sage}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, background: "#fff" }}>
            <option>Sort: Freshest first</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Highest rated</option>
          </select>
        </div>
        
        {products.length === 0 ? (
          <div style={{ textAlign: "center", padding: 60, color: "#888" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>No produce found</div>
            <div style={{ fontSize: 14, marginTop: 8 }}>Try adjusting your filters</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
            {products.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} setSelectedProduct={setSelectedProduct} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductModal({ product: p, onClose, addToCart }) {
  return (
    <div style={{ background: "#fff", borderRadius: 24, padding: 32, maxWidth: 560, width: "100%", position: "relative" }}>
      <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "#f5f5f5", border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ background: `linear-gradient(135deg, #E8F5E9, #C8E6C9)`, borderRadius: 16, padding: "28px 20px", textAlign: "center", minWidth: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 64 }}>{p.img}</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: COLORS.leaf, fontWeight: 600, marginBottom: 4 }}>{p.category}</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: COLORS.leafDark, margin: "0 0 8px" }}>{p.name}</h2>
          <div style={{ fontSize: 14, color: "#888", marginBottom: 16 }}>by {p.farmer}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.leaf, marginBottom: 16 }}>{p.price}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[
              ["📍 Location", p.county],
              ["📦 Available", p.qty],
              ["⭐ Grade", p.grade],
              ["📅 Harvested", p.harvest],
              ["🌿 Organic", p.organic ? "Yes ✓" : "No"],
              ["❄️ Cold Storage", p.cold ? "Available" : "N/A"],
            ].map(([k, v]) => (
              <div key={k} style={{ background: "#f9f9f9", borderRadius: 8, padding: "8px 12px" }}>
                <div style={{ fontSize: 11, color: "#aaa" }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#333" }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => addToCart(p)} className="btn-primary" style={{ flex: 1, background: COLORS.leaf, color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
              Add to Cart
            </button>
            <button style={{ background: COLORS.cream, color: COLORS.leafDark, border: `1px solid ${COLORS.sage}`, borderRadius: 12, padding: "14px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
              💬 Contact Farmer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ cart, setCart, total, onClose, showNotif }) {
  const removeItem = (id) => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty <= 0) { removeItem(id); return; }
    setCart(c => c.map(i => i.id === id ? { ...i, qty } : i));
  };

  return (
    <div style={{ padding: 24, height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: COLORS.leafDark, margin: 0 }}>🛒 Your Cart ({cart.length})</h2>
        <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", fontSize: 18 }}>✕</button>
      </div>

      {cart.length === 0 ? (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "#888", gap: 12 }}>
          <span style={{ fontSize: 48 }}>🛒</span>
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0", borderBottom: `1px solid ${COLORS.sage}` }}>
                <div style={{ background: "#E8F5E9", borderRadius: 10, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{item.img}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>{item.price}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: 28, height: 28, border: `1px solid ${COLORS.sage}`, borderRadius: "50%", background: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                  <span style={{ fontWeight: 600, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: 28, height: 28, border: `1px solid ${COLORS.sage}`, borderRadius: "50%", background: COLORS.leaf, color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: `2px solid ${COLORS.sage}`, paddingTop: 20 }}>
            <div style={{ background: "#f0f7f0", borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 14, color: "#666" }}>Subtotal</span>
                <span style={{ fontWeight: 600 }}>KES {total.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 14, color: "#666" }}>Platform fee (3%)</span>
                <span style={{ fontWeight: 600 }}>KES {Math.round(total * 0.03).toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${COLORS.sage}`, paddingTop: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.leafDark }}>Total</span>
                <span style={{ fontSize: 16, fontWeight: 800, color: COLORS.leaf }}>KES {Math.round(total * 1.03).toLocaleString()}</span>
              </div>
            </div>
            <button onClick={() => showNotif("Order placed! Escrow payment processing...")} className="btn-primary" style={{ width: "100%", background: COLORS.leaf, color: "#fff", border: "none", borderRadius: 14, padding: "16px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
              🔒 Secure Checkout via M-Pesa
            </button>
            <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "#aaa" }}>
              🛡️ Protected by Lima Link Escrow System
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StorageView() {
  const [selected, setSelected] = useState(null);
  const [bookingQty, setBookingQty] = useState(50);

  return (
    <div style={{ paddingTop: 24 }}>
      <div style={{ background: `linear-gradient(135deg, #E8F4FD, #D0EBFF)`, borderRadius: 20, padding: 32, marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1B4F72", margin: "0 0 8px" }}>❄️ Cold Storage Network</h1>
        <p style={{ color: "#444", fontSize: 15, margin: 0 }}>Book affordable cold storage near you. Reduce post-harvest losses. Get expiry alerts.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 32 }}>
        {COLD_STORAGE.map(s => (
          <div key={s.name} style={{ background: "#fff", borderRadius: 16, padding: 24, border: selected?.name === s.name ? `2px solid ${COLORS.sky}` : `1px solid ${COLORS.sage}`, cursor: "pointer", transition: "all 0.2s", boxShadow: selected?.name === s.name ? "0 8px 24px rgba(116,192,252,0.2)" : "none" }}
            onClick={() => setSelected(s)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "#1B4F72", margin: "0 0 4px" }}>{s.name}</h3>
                <div style={{ fontSize: 13, color: "#888" }}>📍 {s.location}</div>
              </div>
              <div style={{ background: "#E8F4FD", borderRadius: 10, padding: "8px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.sky }}>{s.temp}</div>
                <div style={{ fontSize: 10, color: "#888" }}>Temperature</div>
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: "#666" }}>Capacity used</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.capacity}%</span>
              </div>
              <div style={{ background: "#f0f0f0", borderRadius: 4, height: 8 }}>
                <div style={{ width: `${s.capacity}%`, height: "100%", background: s.capacity > 80 ? COLORS.orange : COLORS.sky, borderRadius: 4, transition: "width 0.5s" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div><div style={{ fontSize: 12, color: "#aaa" }}>Available</div><div style={{ fontWeight: 700, color: "#1B4F72" }}>{s.available}</div></div>
              <div><div style={{ fontSize: 12, color: "#aaa" }}>Fee</div><div style={{ fontWeight: 700, color: COLORS.leaf }}>{s.fee}</div></div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ background: "#fff", borderRadius: 20, padding: 32, border: `1px solid ${COLORS.sage}`, marginBottom: 32 }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#1B4F72", marginBottom: 20 }}>Book Storage at {selected.name}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, marginBottom: 8, color: "#555" }}>Quantity to Store (kg)</label>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input type="range" min={10} max={500} value={bookingQty} onChange={e => setBookingQty(+e.target.value)} style={{ flex: 1, accentColor: COLORS.sky }} />
                <span style={{ fontWeight: 700, fontSize: 18, color: "#1B4F72", minWidth: 60 }}>{bookingQty} kg</span>
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, marginBottom: 8, color: "#555" }}>Duration (days)</label>
              <select style={{ width: "100%", border: `1px solid ${COLORS.sage}`, borderRadius: 8, padding: "10px 12px", fontSize: 14 }}>
                {[3, 7, 14, 30].map(d => <option key={d}>{d} days</option>)}
              </select>
            </div>
          </div>
          <div style={{ background: "#E8F4FD", borderRadius: 12, padding: 20, marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 14, color: "#666" }}>Estimated cost (7 days)</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#1B4F72" }}>KES {(bookingQty * 7 * 15).toLocaleString()}</div>
            </div>
            <button className="btn-primary" style={{ background: "#74C0FC", color: "#1B4F72", border: "none", borderRadius: 12, padding: "14px 28px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
              Book Now →
            </button>
          </div>
        </div>
      )}

      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}` }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.leafDark, marginBottom: 16 }}>📦 Your Storage Inventory</h3>
        <div style={{ background: "#f9fdf9", borderRadius: 10, padding: 20, textAlign: "center", color: "#888" }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>📦</div>
          <div>No active storage bookings. Book your first storage above.</div>
        </div>
      </div>
    </div>
  );
}

function PricesView() {
  const [timeframe, setTimeframe] = useState("week");

  return (
    <div style={{ paddingTop: 24 }}>
      <div style={{ background: `linear-gradient(135deg, #FFF8E7, #FFF3D0)`, borderRadius: 20, padding: 32, marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: COLORS.leafDark, margin: "0 0 8px" }}>📊 Market Intelligence</h1>
        <p style={{ color: "#666", margin: 0, fontSize: 15 }}>Real-time prices updated daily from 47 counties · Powered by Lima Link AI</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["day", "week", "month"].map(t => (
          <button key={t} onClick={() => setTimeframe(t)} style={{ background: timeframe === t ? COLORS.gold : "#fff", color: timeframe === t ? COLORS.leafDark : "#666", border: `1px solid ${COLORS.gold}`, borderRadius: 8, padding: "8px 20px", cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "all 0.2s" }}>
            {t === "day" ? "Today" : t === "week" ? "This Week" : "This Month"}
          </button>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.sage}`, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.sage}`, background: "#f9fdf9" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16, fontSize: 12, fontWeight: 600, color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            <div>Produce</div><div>Today</div><div>Last Week</div><div>Change</div>
          </div>
        </div>
        {MARKET_PRICES.map((p, i) => (
          <div key={p.item} style={{ padding: "20px 24px", borderBottom: i < MARKET_PRICES.length - 1 ? `1px solid #f0f0f0` : "none", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16, alignItems: "center" }}>
            <div style={{ fontWeight: 600, fontSize: 15, color: COLORS.leafDark }}>{p.item}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.leaf }}>KES {p.today}</div>
            <div style={{ fontSize: 15, color: "#888" }}>KES {p.week}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: p.change.startsWith("+") ? COLORS.leaf : COLORS.orange, background: p.change.startsWith("+") ? "#E8F5E9" : "#FFF3E0", borderRadius: 8, padding: "4px 10px", display: "inline-block" }}>{p.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { title: "🔥 Trending Up", items: ["Avocado +12%", "Beans +8%", "Tomatoes +7%"], color: "#E8F5E9", border: "#A5D6A7" },
          { title: "📉 Declining", items: ["Potatoes -12%", "Maize -5%", "Onions -3%"], color: "#FFF3E0", border: "#FFCC80" },
          { title: "💡 Buy Signal", items: ["Potatoes (low price)", "Maize (post-season)"], color: "#E3F2FD", border: "#90CAF9" },
          { title: "⚠️ Sell Urgently", items: ["Tomatoes (peak price)", "Avocado (high demand)"], color: "#FCE4EC", border: "#F48FB1" },
        ].map(card => (
          <div key={card.title} style={{ background: card.color, borderRadius: 14, padding: 20, border: `1px solid ${card.border}` }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.leafDark, marginBottom: 12 }}>{card.title}</div>
            {card.items.map(item => (
              <div key={item} style={{ fontSize: 13, color: "#555", padding: "4px 0", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>{item}</div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ background: `linear-gradient(135deg, ${COLORS.leaf}, ${COLORS.leafLight})`, borderRadius: 16, padding: 24, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>🤖 Lima Link AI Forecast</div>
          <div style={{ opacity: 0.85, fontSize: 14 }}>Tomato prices expected to rise 15-20% next week due to dry weather in Kirinyaga. Consider stocking up now.</div>
        </div>
        <button style={{ background: COLORS.gold, color: COLORS.leafDark, border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", fontSize: 14, marginLeft: 20 }}>
          Full Report →
        </button>
      </div>
    </div>
  );
}

function FarmerDashboard({ orders, wallet }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div style={{ paddingTop: 24 }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.leafDark}, ${COLORS.leaf})`, borderRadius: 20, padding: 32, marginBottom: 28, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 4 }}>Welcome back,</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 4px" }}>Grace Wanjiku 👨‍🌾</h1>
          <div style={{ opacity: 0.8, fontSize: 14 }}>📍 Kirinyaga County · ✓ KYC Verified · ★ 4.8 Rating</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 14, padding: "16px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>3</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>Active Orders</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 14, padding: "16px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>5</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>Listings Live</div>
          </div>
        </div>
      </div>

      {/* Wallet */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <div style={{ background: `linear-gradient(135deg, ${COLORS.leaf}, ${COLORS.leafLight})`, borderRadius: 16, padding: 24, color: "#fff" }}>
          <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 4 }}>💰 Available Balance</div>
          <div style={{ fontSize: 32, fontWeight: 800 }}>KES {wallet.available.toLocaleString()}</div>
          <button style={{ background: "rgba(255,255,255,0.2)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", marginTop: 12, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Withdraw →</button>
        </div>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}` }}>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>⏳ Pending (In Escrow)</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.gold }}>KES {wallet.pending.toLocaleString()}</div>
          <div style={{ fontSize: 12, color: "#aaa", marginTop: 8 }}>Released upon delivery confirmation</div>
        </div>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}` }}>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>📊 This Month</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.leafDark }}>KES {(wallet.total * 0.72).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</div>
          <div style={{ fontSize: 12, color: COLORS.leaf, fontWeight: 600, marginTop: 8 }}>▲ 23% vs last month</div>
        </div>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}` }}>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>💳 Payment Methods</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.leafDark, marginBottom: 8 }}>M-Pesa: 07XX XXX 890</div>
          <button style={{ background: "#f0f7f0", color: COLORS.leaf, border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Add Account</button>
        </div>
      </div>

      {/* Orders Table */}
      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.sage}`, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.sage}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.leafDark, margin: 0 }}>Recent Orders</h3>
          <button style={{ background: COLORS.leaf, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>+ New Listing</button>
        </div>
        {orders.map(o => (
          <div key={o.id} style={{ padding: "16px 24px", borderBottom: `1px solid #f5f5f5`, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ background: "#f0f7f0", borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 600, color: COLORS.leaf, minWidth: 100, textAlign: "center" }}>{o.id}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{o.product}</div>
              <div style={{ fontSize: 12, color: "#888" }}>Buyer: {o.buyer} · {o.date}</div>
            </div>
            <div style={{ fontWeight: 700, color: COLORS.leaf, fontSize: 15 }}>{o.amount}</div>
            <div style={{ background: o.status === "Delivered" ? "#E8F5E9" : o.status === "In Transit" ? "#E3F2FD" : "#FFF8E1", color: o.status === "Delivered" ? "#2D6A4F" : o.status === "In Transit" ? "#1565C0" : "#E65100", borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: 600 }}>
              {o.status === "Delivered" ? "✓ " : o.status === "In Transit" ? "🚚 " : "⏳ "}{o.status}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.leafDark, marginBottom: 16 }}>Quick Actions</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
          {[
            { icon: "➕", label: "Add Listing", color: "#E8F5E9" },
            { icon: "❄️", label: "Book Cold Storage", color: "#E3F2FD" },
            { icon: "📊", label: "View Prices", color: "#FFF8E1" },
            { icon: "💬", label: "Message Buyers", color: "#F3E5F5" },
            { icon: "📋", label: "Transaction History", color: "#FCE4EC" },
            { icon: "⭐", label: "My Reviews", color: "#FFF3E0" },
          ].map(a => (
            <button key={a.label} style={{ background: a.color, border: `1px solid ${COLORS.sage}`, borderRadius: 14, padding: "20px 16px", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseOut={e => e.currentTarget.style.transform = "none"}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{a.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.leafDark }}>{a.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyerDashboard() {
  return (
    <div style={{ paddingTop: 24 }}>
      <div style={{ background: `linear-gradient(135deg, #1B3A4B, #2C5F7A)`, borderRadius: 20, padding: 32, marginBottom: 28, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 4 }}>Buyer Account</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 4px" }}>Naivas Supermarkets 🏢</h1>
          <div style={{ opacity: 0.8, fontSize: 14 }}>✓ Business Verified · Premium Buyer · 142 Orders Placed</div>
        </div>
        <button style={{ background: COLORS.gold, color: COLORS.leafDark, border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          🛒 Browse Produce →
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total Spent (MTD)", value: "KES 284,500", icon: "💰", color: "#E8F5E9" },
          { label: "Orders This Month", value: "18", icon: "📦", color: "#E3F2FD" },
          { label: "Active Deliveries", value: "4", icon: "🚚", color: "#FFF8E1" },
          { label: "Preferred Farmers", value: "12", icon: "⭐", color: "#FCE4EC" },
        ].map(s => (
          <div key={s.label} style={{ background: s.color, borderRadius: 16, padding: 20, border: `1px solid ${COLORS.sage}` }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.leafDark }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}`, marginBottom: 24 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.leafDark, marginBottom: 20 }}>Active Orders</h3>
        {ORDERS.map(o => (
          <div key={o.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid #f5f5f5` }}>
            <div style={{ fontSize: 28 }}>📦</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{o.product}</div>
              <div style={{ fontSize: 12, color: "#888" }}>Farmer · {o.date}</div>
            </div>
            <div style={{ fontWeight: 700, color: COLORS.leaf }}>{o.amount}</div>
            <div style={{ background: o.status === "Delivered" ? "#E8F5E9" : "#E3F2FD", color: o.status === "Delivered" ? "#2D6A4F" : "#1565C0", borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: 600 }}>
              {o.status}
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: `linear-gradient(135deg, #E8F5E9, #C8E6C9)`, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sage}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.leafDark, marginBottom: 4 }}>🤝 Schedule Standing Order</div>
          <div style={{ fontSize: 14, color: "#666" }}>Set up recurring deliveries from your favourite farmers. Never run out of stock.</div>
        </div>
        <button className="btn-primary" style={{ background: COLORS.leaf, color: "#fff", border: "none", borderRadius: 12, padding: "14px 24px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          Set Up →
        </button>
      </div>
    </div>
  );
}
