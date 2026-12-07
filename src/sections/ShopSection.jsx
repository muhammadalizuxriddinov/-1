import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { PRODUCTS_DATA } from "../data/clubData";

const CATEGORY_KEYS = ["All", "Mouse", "Keyboard", "Audio", "Console"];

export default function ShopSection({
  lang,
  t,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [orderBanner, setOrderBanner] = useState("");

  const filteredProducts = PRODUCTS_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const title = item[lang].name.toLowerCase();
    const info = item[lang].info.toLowerCase();
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || title.includes(q) || info.includes(q);
    return matchesCategory && matchesQuery;
  });

  const cartItems = PRODUCTS_DATA.filter((item) => (cart[item.id] || 0) > 0);
  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * (cart[item.id] || 0),
    0,
  );

  function handleCheckout() {
    if (cartCount === 0) return;
    setOrderBanner(
      t.orderSuccess(cartCount, cartTotal.toLocaleString("ru-RU")),
    );
    onClearCart();
  }

  return (
    <section id="shop" className="section">
      <div className="section-header-row">
        <div>
          <h2 className="section-title">{t.shopTitle}</h2>
          <p className="section-subtitle">{t.shopSubtitle}</p>
        </div>

        <div className="cart-pill">
          <span>🛒 {t.cartTitle}:</span>
          <strong>{cartCount}</strong>
          <span>•</span>
          <strong>
            {cartTotal.toLocaleString("ru-RU")} {t.currency}
          </strong>
        </div>
      </div>

      <div className="shop-toolbar">
        <div className="filter-group">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-btn ${selectedCategory === key ? "filter-btn-active" : ""}`}
              onClick={() => setSelectedCategory(key)}
            >
              {t.shopCategories[key]}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="search-input"
          placeholder={t.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => {
          const localized = product[lang];
          return (
            <ProductCard
              key={product.id}
              icon={product.icon}
              name={localized.name}
              info={localized.info}
              badge={localized.badge}
              priceFormatted={`${product.price.toLocaleString("ru-RU")} ${t.currency}`}
              inCart={cart[product.id] || 0}
              addLabel={t.addToCartBtn}
              inCartLabel={t.inCartBtn}
              onAdd={() => {
                setOrderBanner("");
                onAddToCart(product.id);
              }}
            />
          );
        })}
      </div>

      <div className="cart-panel">
        <div className="cart-panel-head">
          <h3 className="cart-panel-title">🛒 {t.cartTitle}</h3>
          {cartItems.length > 0 && (
            <button type="button" className="mini-btn" onClick={onClearCart}>
              {t.clearCartBtn}
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <p className="cart-empty">{t.cartEmpty}</p>
        ) : (
          <>
            <ul className="cart-list">
              {cartItems.map((item) => {
                const qty = cart[item.id];
                const lineTotal = item.price * qty;
                return (
                  <li key={item.id} className="cart-row">
                    <div>
                      <strong>{item[lang].name}</strong>
                      <span className="cart-row-sub">
                        {" "}
                        — {item.price.toLocaleString("ru-RU")} {t.currency}
                      </span>
                    </div>

                    <div className="cart-row-actions">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        −
                      </button>
                      <span className="qty-value">{qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onAddToCart(item.id)}
                      >
                        +
                      </button>
                      <strong className="cart-line-total">
                        {lineTotal.toLocaleString("ru-RU")} {t.currency}
                      </strong>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cart-summary-bar">
              <div>
                <span className="summary-label">{t.totalLabel}</span>
                <strong className="summary-price">
                  {cartTotal.toLocaleString("ru-RU")} {t.currency}
                </strong>
              </div>
              <button
                type="button"
                className="submit-btn"
                onClick={handleCheckout}
              >
                {t.checkoutBtn}
              </button>
            </div>
          </>
        )}

        {orderBanner && <div className="booking-success">✅ {orderBanner}</div>}
      </div>
    </section>
  );
}
