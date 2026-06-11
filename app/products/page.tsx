"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  category?: string;
  rating?: number;
  reviews?: Review[];
};

type Review = {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
};

type CartItem = Product & { quantity: number };

const AD_IMAGES = [
  "https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1481437156560-3205f6a55735?q=80&w=1200&auto=format&fit=crop",
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Home", "Sports", "Books", "Beauty"];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Search, Filter, Sort
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Cart Sidebar
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [alertConfig, setAlertConfig] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Review Modal
  const [reviewProduct, setReviewProduct] = useState<Product | null>(null);
  const [reviewForm, setReviewForm] = useState({ user: "", rating: 5, comment: "" });

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    category: "Electronics",
  });

  useEffect(() => {
    fetchProducts();
    loadCart();
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlist(savedWishlist);
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");
      // Inject mock ratings/reviews for demo if not present
      const enriched = res.data.map((p: Product) => ({
        ...p,
        rating: p.rating ?? parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
        reviews: p.reviews ?? [],
        category: p.category ?? CATEGORIES[Math.floor(Math.random() * (CATEGORIES.length - 1)) + 1],
      }));
      setProducts(enriched);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart);
  };

  const saveCart = (cart: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartItems(cart);
  };

  const showAlert = (message: string, type: "success" | "error" = "success") => {
    setAlertConfig({ message, type });
    setTimeout(() => setAlertConfig(null), 3000);
  };

  // ── CART FUNCTIONS ──
  const addToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const existing = cartItems.find((item) => item._id === product._id);
    let updated: CartItem[];
    if (existing) {
      updated = cartItems.map((item) =>
        item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updated = [...cartItems, { ...product, quantity: 1 }];
    }
    saveCart(updated);
    showAlert("Added to cart!");
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) => (item._id === id ? { ...item, quantity: item.quantity + delta } : item))
      .filter((item) => item.quantity > 0);
    saveCart(updated);
  };

  const removeFromCart = (id: string) => {
    saveCart(cartItems.filter((item) => item._id !== id));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // ── WISHLIST ──
  const toggleWishlist = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updated = wishlist.includes(id)
      ? wishlist.filter((wid) => wid !== id)
      : [...wishlist, id];
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    showAlert(wishlist.includes(id) ? "Removed from wishlist" : "Added to wishlist ❤️");
  };

  // ── REVIEW ──
  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewProduct) return;
    const newReview: Review = {
      id: Date.now().toString(),
      user: reviewForm.user || "Anonymous",
      rating: reviewForm.rating,
      comment: reviewForm.comment,
      date: new Date().toLocaleDateString(),
    };
    const updatedProducts = products.map((p) => {
      if (p._id === reviewProduct._id) {
        const updatedReviews = [...(p.reviews || []), newReview];
        const avgRating = parseFloat(
          (updatedReviews.reduce((s, r) => s + r.rating, 0) / updatedReviews.length).toFixed(1)
        );
        return { ...p, reviews: updatedReviews, rating: avgRating };
      }
      return p;
    });
    setProducts(updatedProducts);
    setReviewProduct(null);
    setReviewForm({ user: "", rating: 5, comment: "" });
    showAlert("Review submitted!");
  };

  // ── FILTER + SORT ──
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        break;
    }

    return result;
  }, [products, searchQuery, selectedCategory, sortBy, priceRange]);

  // ── CRUD ──
  const triggerDeleteConfirm = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDeleteProductId(id);
  };

  const executeDelete = async () => {
    if (!deleteProductId) return;
    try {
      await api.delete(`/products/${deleteProductId}`);
      setProducts((prev) => prev.filter((item) => item._id !== deleteProductId));
      setDeleteProductId(null);
      showAlert("Deleted successfully");
    } catch {
      showAlert("Failed to delete", "error");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      showAlert("Title and Price are required", "error");
      return;
    }
    try {
      const res = await api.post("/products", {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        image: formData.image || undefined,
        category: formData.category,
      });
      setProducts((prev) => [
        { ...res.data, rating: 5, reviews: [], category: formData.category },
        ...prev,
      ]);
      setFormData({ title: "", description: "", price: "", image: "", category: "Electronics" });
      setIsAddModalOpen(false);
      showAlert("Product added!");
    } catch {
      showAlert("Failed to add product", "error");
    }
  };

  const triggerEditModal = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price.toString(),
      image: product.image || "",
      category: product.category || "Electronics",
    });
    setIsEditModalOpen(true);
  };

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !formData.title || !formData.price) {
      showAlert("Title and Price are required", "error");
      return;
    }
    try {
      const res = await api.put(`/products/${editingProduct._id}`, {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        image: formData.image || undefined,
        category: formData.category,
      });
      setProducts((prev) =>
        prev.map((item) =>
          item._id === editingProduct._id
            ? { ...res.data, rating: item.rating, reviews: item.reviews, category: formData.category }
            : item
        )
      );
      setFormData({ title: "", description: "", price: "", image: "", category: "Electronics" });
      setIsEditModalOpen(false);
      setEditingProduct(null);
      showAlert("Product updated!");
    } catch {
      showAlert("Failed to update", "error");
    }
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setFormData({ title: "", description: "", price: "", image: "", category: "Electronics" });
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingProduct(null);
    setFormData({ title: "", description: "", price: "", image: "", category: "Electronics" });
  };

  const renderStars = (rating: number, interactive = false, onRate?: (r: number) => void) => (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={`star ${s <= Math.round(rating) ? "filled" : ""} ${interactive ? "interactive" : ""}`}
          onClick={interactive && onRate ? () => onRate(s) : undefined}
        >
          ★
        </span>
      ))}
    </div>
  );

  return (
    <div className="page">
      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <h2 className="logo" onClick={() => router.push("/")}>ShopNova</h2>
        <div className="navSearch">
          <input
            className="searchInput"
            type="text"
            placeholder="🔍 Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="navLinks">
          <button className="addBtn" onClick={() => setIsAddModalOpen(true)}>+ Add Product</button>
          <button onClick={() => router.push("/")}>Home</button>
          <button className="wishlistBtn" onClick={() => router.push("/wishlist")}>
            ❤️ {wishlist.length}
          </button>
          <button className="cartNavBtn" onClick={() => setIsCartOpen(true)}>
            🛒 {cartCount}
          </button>
        </div>
      </nav>

      {/* ── MARQUEE ── */}
      <div className="marqueeContainer">
        <div className="marqueeTrack">
          {[...AD_IMAGES, ...AD_IMAGES].map((url, index) => (
            <div className="marqueeItem" key={index}>
              <img src={url} alt={`Ad ${index + 1}`} />
              <div className="marqueeOverlay">🔥 Special Offer!</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ALERT ── */}
      {alertConfig && (
        <div className={`customAlert ${alertConfig.type}`}>
          <p>{alertConfig.message}</p>
        </div>
      )}

      {/* ── FILTER BAR ── */}
      <div className="filterBar">
        <div className="categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`catBtn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="filterRight">
          <div className="priceFilter">
            <label>Max: ₹{priceRange[1].toLocaleString()}</label>
            <input
              type="range"
              min={0}
              max={100000}
              step={500}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            />
          </div>
          <select
            className="sortSelect"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="resultsCount">
        <span>{filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found</span>
        {(searchQuery || selectedCategory !== "All") && (
          <button className="clearFilters" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
            Clear filters ✕
          </button>
        )}
      </div>

      {/* ── PRODUCT GRID ── */}
      <div className="mainContent">
        <div className="productsGrid">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div className="skeletonCard" key={i}>
                  <div className="skeletonImg shimmer" />
                  <div className="skeletonBody">
                    <div className="skeletonLine shimmer" style={{ width: "70%" }} />
                    <div className="skeletonLine shimmer" style={{ width: "50%" }} />
                    <div className="skeletonLine shimmer" style={{ width: "40%" }} />
                  </div>
                </div>
              ))
            : filteredProducts.length === 0
            ? (
              <div className="emptyState">
                <p>🔍 No products match your search.</p>
                <button onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
                  Clear filters
                </button>
              </div>
            )
            : filteredProducts.map((item) => (
              <div
                className="card"
                key={item._id}
                onClick={() => router.push(`/products/${item._id}`)}
              >
                <div className="cardImgWrap">
                  <img src={item.image || "https://via.placeholder.com/500"} alt={item.title} />
                  <button
                    className={`wishlistIcon ${wishlist.includes(item._id) ? "wishlisted" : ""}`}
                    onClick={(e) => toggleWishlist(e, item._id)}
                    title="Wishlist"
                  >
                    {wishlist.includes(item._id) ? "❤️" : "🤍"}
                  </button>
                  {item.category && (
                    <span className="categoryTag">{item.category}</span>
                  )}
                </div>
                <div className="content">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <div className="ratingRow">
                    {renderStars(item.rating || 0)}
                    <span className="ratingNum">{item.rating?.toFixed(1)} ({item.reviews?.length || 0})</span>
                    <button
                      className="reviewLink"
                      onClick={(e) => { e.stopPropagation(); setReviewProduct(item); }}
                    >
                      + Review
                    </button>
                  </div>
                  <h3>₹{item.price.toLocaleString()}</h3>
                  <div className="buttons">
                    <button className="cartBtn" onClick={(e) => addToCart(e, item)}>Add to Cart</button>
                    <button className="editBtnCard" onClick={(e) => triggerEditModal(e, item)}>Edit</button>
                    <button className="deleteBtn" onClick={(e) => triggerDeleteConfirm(e, item._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* ── CART SIDEBAR ── */}
      {isCartOpen && (
        <div className="cartOverlay" onClick={() => setIsCartOpen(false)}>
          <div className="cartSidebar" onClick={(e) => e.stopPropagation()}>
            <div className="cartHeader">
              <h3>🛒 Cart ({cartCount})</h3>
              <button className="closeCart" onClick={() => setIsCartOpen(false)}>✕</button>
            </div>
            <div className="cartItems">
              {cartItems.length === 0 ? (
                <div className="emptyCart">
                  <p>Your cart is empty</p>
                  <button onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div className="cartItem" key={item._id}>
                    <img src={item.image || "https://via.placeholder.com/80"} alt={item.title} />
                    <div className="cartItemInfo">
                      <p className="cartItemTitle">{item.title}</p>
                      <p className="cartItemPrice">₹{(item.price * item.quantity).toLocaleString()}</p>
                      <div className="qtyControls">
                        <button onClick={() => updateCartQuantity(item._id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item._id, 1)}>+</button>
                        <button className="removeBtn" onClick={() => removeFromCart(item._id)}>🗑</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="cartFooter">
                <div className="cartTotal">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
                <button className="checkoutBtn" onClick={() => router.push("/cart")}>
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── REVIEW MODAL ── */}
      {reviewProduct && (
        <div className="modalOverlay" onClick={() => setReviewProduct(null)}>
          <div className="modalContent reviewModal" onClick={(e) => e.stopPropagation()}>
            <h3>⭐ Review: {reviewProduct.title}</h3>

            {/* Show existing reviews */}
            {(reviewProduct.reviews?.length || 0) > 0 && (
              <div className="existingReviews">
                {reviewProduct.reviews!.slice(-3).map((r) => (
                  <div className="reviewItem" key={r.id}>
                    <div className="reviewTop">
                      <strong>{r.user}</strong>
                      {renderStars(r.rating)}
                      <span className="reviewDate">{r.date}</span>
                    </div>
                    <p>{r.comment}</p>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={submitReview}>
              <div className="formGroup">
                <label>Your Name</label>
                <input
                  type="text"
                  value={reviewForm.user}
                  onChange={(e) => setReviewForm({ ...reviewForm, user: e.target.value })}
                  placeholder="Enter your name"
                />
              </div>
              <div className="formGroup">
                <label>Rating</label>
                {renderStars(reviewForm.rating, true, (r) => setReviewForm({ ...reviewForm, rating: r }))}
              </div>
              <div className="formGroup">
                <label>Comment</label>
                <textarea
                  rows={3}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="Share your experience..."
                  required
                />
              </div>
              <div className="modalActions">
                <button type="button" className="cancelBtn" onClick={() => setReviewProduct(null)}>Cancel</button>
                <button type="submit" className="submitBtn">Submit Review</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── ADD MODAL ── */}
      {isAddModalOpen && (
        <div className="modalOverlay" onClick={closeAddModal}>
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Product</h3>
            <form onSubmit={handleAddProduct}>
              <div className="formGroup">
                <label>Title *</label>
                <input type="text" required value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Product title" />
              </div>
              <div className="formGroup">
                <label>Category</label>
                <select className="formSelect" value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                  {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="formGroup">
                <label>Price (₹) *</label>
                <input type="number" required value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })} placeholder="0" />
              </div>
              <div className="formGroup">
                <label>Image URL</label>
                <input type="text" value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
              </div>
              <div className="formGroup">
                <label>Description</label>
                <textarea rows={3} value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description..." />
              </div>
              <div className="modalActions">
                <button type="button" className="cancelBtn" onClick={closeAddModal}>Cancel</button>
                <button type="submit" className="submitBtn">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── EDIT MODAL ── */}
      {isEditModalOpen && (
        <div className="modalOverlay" onClick={closeEditModal}>
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Product</h3>
            <form onSubmit={handleEditProduct}>
              <div className="formGroup">
                <label>Title *</label>
                <input type="text" required value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="formGroup">
                <label>Category</label>
                <select className="formSelect" value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                  {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="formGroup">
                <label>Price (₹) *</label>
                <input type="number" required value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
              </div>
              <div className="formGroup">
                <label>Image URL</label>
                <input type="text" value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
              </div>
              <div className="formGroup">
                <label>Description</label>
                <textarea rows={3} value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="modalActions">
                <button type="button" className="cancelBtn" onClick={closeEditModal}>Cancel</button>
                <button type="submit" className="editSubmitBtn">Update Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRM ── */}
      {deleteProductId && (
        <div className="modalOverlay" onClick={() => setDeleteProductId(null)}>
          <div className="modalContent confirmModal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Product</h3>
            <p>Are you sure? This action cannot be undone.</p>
            <div className="modalActions">
              <button className="cancelBtn" onClick={() => setDeleteProductId(null)}>Cancel</button>
              <button className="confirmDeleteBtn" onClick={executeDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer className="premiumFooter">
        <div className="footerContainer">
          <div className="footerGrid">
            <div className="footerColumn brandCol">
              <h2 className="footerLogo">ShopNova</h2>
              <p className="brandDesc">Your destination for ultimate tech, lifestyle, and global trends. Delivering premium quality right to your doorstep.</p>
              <div className="socialIcons">
                <span className="icon">FB</span>
                <span className="icon">TW</span>
                <span className="icon">IG</span>
                <span className="icon">LN</span>
              </div>
            </div>
            <div className="footerColumn">
              <h4>Quick Navigation</h4>
              <ul>
                <li onClick={() => router.push("/")}>Home</li>
                <li onClick={() => setIsCartOpen(true)}>View Cart</li>
                <li onClick={() => setIsAddModalOpen(true)}>List a Product</li>
                <li>Track Order</li>
              </ul>
            </div>
            <div className="footerColumn">
              <h4>Customer Support</h4>
              <ul>
                <li>Help Center</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Contact Support</li>
              </ul>
            </div>
            <div className="footerColumn newsletterCol">
              <h4>Stay Updated</h4>
              <p>Get notified about fresh drops, discounts, and exclusive deals.</p>
              <form className="newsletterForm" onSubmit={(e) => { e.preventDefault(); showAlert("Subscribed successfully!"); }}>
                <input type="email" placeholder="Enter your email" required />
                <button type="submit">Join</button>
              </form>
            </div>
          </div>
          <hr className="footerDivider" />
          <div className="footerBottom">
            <p>&copy; {new Date().getFullYear()} ShopNova Inc. All rights reserved.</p>
            <div className="footerBottomLinks"><span>Security</span><span>Sitemap</span></div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        * { box-sizing: border-box; }

        .page {
          min-height: 100vh;
          background: #020617;
          display: flex;
          flex-direction: column;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .mainContent { flex: 1; }

        /* ── NAVBAR ── */
        .navbar {
          height: 70px;
          background: #0f172a;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 24px;
          border-bottom: 1px solid #1e293b;
          position: sticky;
          top: 0;
          z-index: 100;
          gap: 16px;
        }
        .logo { color: white; cursor: pointer; margin: 0; white-space: nowrap; }
        .navSearch { flex: 1; max-width: 420px; }
        .searchInput {
          width: 100%;
          background: #1e293b;
          border: 1px solid #334155;
          color: white;
          padding: 10px 16px;
          border-radius: 10px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
        }
        .searchInput:focus { border-color: #3b82f6; }
        .searchInput::placeholder { color: #64748b; }
        .navLinks { display: flex; gap: 8px; align-items: center; }
        .navLinks button {
          background: #3b82f6;
          border: none;
          color: white;
          padding: 9px 14px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          font-size: 14px;
          white-space: nowrap;
        }
        .addBtn { background: #22c55e !important; }
        .wishlistBtn { background: #1e293b !important; font-size: 15px !important; }
        .cartNavBtn { background: #7c3aed !important; }

        /* ── MARQUEE ── */
        .marqueeContainer {
          overflow: hidden;
          background: #0b1329;
          border-bottom: 1px solid #1e293b;
          padding: 15px 0;
        }
        .marqueeTrack {
          display: flex;
          width: max-content;
          animation: marqueeScroll 25s linear infinite;
        }
        .marqueeContainer:hover .marqueeTrack { animation-play-state: paused; }
        .marqueeItem {
          width: 260px; height: 140px;
          margin: 0 10px;
          flex-shrink: 0;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #1e293b;
        }
        .marqueeItem img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
        .marqueeItem:hover img { transform: scale(1.05); }
        .marqueeOverlay {
          position: absolute; bottom: 0; left: 0; width: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          color: #22c55e; font-size: 12px; font-weight: bold;
          padding: 8px 12px;
        }
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* ── FILTER BAR ── */
        .filterBar {
          background: #0f172a;
          border-bottom: 1px solid #1e293b;
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .categories { display: flex; gap: 8px; flex-wrap: wrap; }
        .catBtn {
          background: #1e293b;
          border: 1px solid #334155;
          color: #94a3b8;
          padding: 7px 16px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s;
        }
        .catBtn:hover { border-color: #3b82f6; color: white; }
        .catBtn.active { background: #3b82f6; border-color: #3b82f6; color: white; }
        .filterRight { display: flex; align-items: center; gap: 16px; }
        .priceFilter { display: flex; align-items: center; gap: 10px; }
        .priceFilter label { color: #94a3b8; font-size: 13px; white-space: nowrap; }
        .priceFilter input[type="range"] { accent-color: #3b82f6; width: 120px; cursor: pointer; }
        .sortSelect {
          background: #1e293b;
          border: 1px solid #334155;
          color: white;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          cursor: pointer;
          outline: none;
        }
        .resultsCount {
          padding: 12px 24px;
          color: #64748b;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .clearFilters {
          background: none;
          border: 1px solid #334155;
          color: #94a3b8;
          padding: 4px 12px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
        }
        .clearFilters:hover { color: white; border-color: #64748b; }

        /* ── SKELETON ── */
        .skeletonCard {
          background: #0f172a;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #1e293b;
        }
        .skeletonImg { height: 220px; width: 100%; }
        .skeletonBody { padding: 20px; display: flex; flex-direction: column; gap: 12px; }
        .skeletonLine { height: 14px; border-radius: 6px; }
        .shimmer {
          background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* ── PRODUCTS GRID ── */
        .productsGrid {
          padding: 30px 24px;
          display: grid;
          gap: 24px;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        }
        .emptyState {
          grid-column: 1 / -1;
          text-align: center;
          padding: 80px 20px;
          color: #64748b;
        }
        .emptyState p { font-size: 18px; margin-bottom: 20px; }
        .emptyState button {
          background: #3b82f6; color: white; border: none;
          padding: 12px 24px; border-radius: 8px; cursor: pointer;
        }

        /* ── CARD ── */
        .card {
          background: #0f172a;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #1e293b;
          cursor: pointer;
          transition: transform 0.18s, border-color 0.18s;
        }
        .card:hover { transform: translateY(-4px); border-color: #3b82f6; }
        .cardImgWrap { position: relative; }
        .cardImgWrap img { width: 100%; height: 220px; object-fit: cover; display: block; }
        .wishlistIcon {
          position: absolute; top: 10px; right: 10px;
          background: rgba(0,0,0,0.6); border: none;
          border-radius: 50%; width: 36px; height: 36px;
          cursor: pointer; font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s;
        }
        .wishlistIcon:hover { transform: scale(1.2); }
        .categoryTag {
          position: absolute; top: 10px; left: 10px;
          background: rgba(59,130,246,0.85);
          color: white; font-size: 11px; font-weight: 600;
          padding: 3px 10px; border-radius: 12px;
          letter-spacing: 0.3px;
        }
        .content { padding: 18px; }
        .content h2 { color: white; margin: 0 0 6px; font-size: 18px; }
        .content p { color: #94a3b8; font-size: 13px; margin: 0 0 10px; line-height: 1.4; }
        .content h3 { color: #22c55e; margin: 8px 0 14px; }
        .ratingRow { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
        .stars { display: flex; gap: 1px; }
        .star { font-size: 14px; color: #334155; }
        .star.filled { color: #f59e0b; }
        .star.interactive { cursor: pointer; transition: transform 0.1s; }
        .star.interactive:hover { transform: scale(1.3); }
        .ratingNum { color: #94a3b8; font-size: 12px; }
        .reviewLink {
          background: none; border: none; color: #3b82f6;
          font-size: 12px; cursor: pointer; padding: 0; margin-left: auto;
        }
        .reviewLink:hover { text-decoration: underline; }
        .buttons { display: flex; gap: 8px; }
        .cartBtn, .editBtnCard, .deleteBtn {
          border: none; padding: 11px 8px; border-radius: 8px;
          color: white; cursor: pointer; font-weight: 500; font-size: 13px;
        }
        .cartBtn { background: #3b82f6; flex: 2; }
        .editBtnCard { background: #eab308; flex: 1; }
        .deleteBtn { background: #ef4444; flex: 1; }

        /* ── CART SIDEBAR ── */
        .cartOverlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 200;
          backdrop-filter: blur(3px);
        }
        .cartSidebar {
          position: absolute; right: 0; top: 0; bottom: 0;
          width: 380px; max-width: 95vw;
          background: #0f172a;
          border-left: 1px solid #1e293b;
          display: flex; flex-direction: column;
          animation: slideInCart 0.3s ease;
        }
        @keyframes slideInCart {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .cartHeader {
          padding: 20px 24px;
          border-bottom: 1px solid #1e293b;
          display: flex; justify-content: space-between; align-items: center;
        }
        .cartHeader h3 { color: white; margin: 0; }
        .closeCart {
          background: #1e293b; border: none; color: #94a3b8;
          width: 32px; height: 32px; border-radius: 8px;
          cursor: pointer; font-size: 16px;
        }
        .cartItems { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
        .emptyCart { text-align: center; padding: 60px 20px; color: #64748b; }
        .emptyCart p { margin-bottom: 20px; }
        .emptyCart button { background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; }
        .cartItem {
          display: flex; gap: 12px;
          background: #1e293b; border-radius: 12px; padding: 12px;
        }
        .cartItem img { width: 64px; height: 64px; object-fit: cover; border-radius: 8px; }
        .cartItemInfo { flex: 1; }
        .cartItemTitle { color: white; font-size: 14px; margin: 0 0 4px; font-weight: 500; }
        .cartItemPrice { color: #22c55e; font-size: 13px; margin: 0 0 8px; font-weight: 600; }
        .qtyControls { display: flex; align-items: center; gap: 6px; }
        .qtyControls button {
          background: #334155; border: none; color: white;
          width: 26px; height: 26px; border-radius: 6px;
          cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center;
        }
        .qtyControls span { color: white; font-size: 14px; min-width: 20px; text-align: center; }
        .removeBtn { background: #7f1d1d !important; margin-left: 4px; }
        .cartFooter { padding: 16px 24px; border-top: 1px solid #1e293b; }
        .cartTotal {
          display: flex; justify-content: space-between;
          color: white; font-weight: 600; font-size: 16px;
          margin-bottom: 14px;
        }
        .checkoutBtn {
          width: 100%; background: #22c55e; color: white;
          border: none; padding: 14px; border-radius: 10px;
          font-size: 15px; font-weight: 600; cursor: pointer;
          transition: background 0.2s;
        }
        .checkoutBtn:hover { background: #16a34a; }

        /* ── MODALS ── */
        .modalOverlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.75);
          display: flex; justify-content: center; align-items: center;
          z-index: 1000; backdrop-filter: blur(4px);
        }
        .modalContent {
          background: #0f172a; border: 1px solid #1e293b;
          padding: 30px; border-radius: 16px;
          width: 100%; max-width: 460px; color: white;
          max-height: 90vh; overflow-y: auto;
        }
        .reviewModal { max-width: 520px; }
        .modalContent h3 { margin: 0 0 20px; }
        .confirmModal p { color: #94a3b8; line-height: 1.5; margin-bottom: 25px; }
        .formGroup { margin-bottom: 14px; display: flex; flex-direction: column; gap: 5px; }
        .formGroup label { font-size: 13px; color: #94a3b8; }
        .formGroup input, .formGroup textarea, .formSelect {
          background: #1e293b; border: 1px solid #334155;
          padding: 10px; border-radius: 8px; color: white; outline: none;
          font-size: 14px; width: 100%;
        }
        .formGroup input:focus, .formGroup textarea:focus { border-color: #3b82f6; }
        .modalActions { display: flex; gap: 12px; margin-top: 20px; }
        .cancelBtn, .submitBtn, .editSubmitBtn, .confirmDeleteBtn {
          flex: 1; padding: 12px; border: none; border-radius: 8px;
          cursor: pointer; font-weight: 500; font-size: 14px;
        }
        .cancelBtn { background: #334155; color: white; }
        .submitBtn { background: #22c55e; color: white; }
        .editSubmitBtn { background: #eab308; color: white; }
        .confirmDeleteBtn { background: #ef4444; color: white; }

        /* ── REVIEWS ── */
        .existingReviews {
          background: #1e293b; border-radius: 10px;
          padding: 12px 16px; margin-bottom: 20px;
          display: flex; flex-direction: column; gap: 10px;
          max-height: 200px; overflow-y: auto;
        }
        .reviewItem { border-bottom: 1px solid #334155; padding-bottom: 10px; }
        .reviewItem:last-child { border-bottom: none; padding-bottom: 0; }
        .reviewTop { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
        .reviewTop strong { color: white; font-size: 13px; }
        .reviewDate { color: #64748b; font-size: 11px; margin-left: auto; }
        .reviewItem p { color: #94a3b8; font-size: 13px; margin: 0; }

        /* ── ALERT ── */
        .customAlert {
          position: fixed; top: 20px; right: 20px;
          padding: 14px 22px; border-radius: 10px; color: white;
          z-index: 2000; box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          animation: slideIn 0.3s ease-out; font-weight: 500; font-size: 14px;
        }
        .customAlert.success { background: #16a34a; border-left: 4px solid #22c55e; }
        .customAlert.error { background: #dc2626; border-left: 4px solid #ef4444; }
        .customAlert p { margin: 0; color: white; }
        @keyframes slideIn {
          from { transform: translateX(120%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        /* ── FOOTER ── */
        .premiumFooter {
          background: #0f172a; border-top: 1px solid #1e293b;
          padding: 60px 0 30px; color: #94a3b8; margin-top: auto;
        }
        .footerContainer { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .footerGrid { display: grid; grid-template-columns: 2fr 1fr 1fr 2fr; gap: 40px; }
        .footerColumn h4 {
          color: white; font-size: 15px; margin: 0 0 16px;
          font-weight: 600; letter-spacing: 0.3px;
        }
        .footerColumn ul { list-style: none; padding: 0; margin: 0; }
        .footerColumn ul li { margin-bottom: 10px; cursor: pointer; font-size: 14px; transition: color 0.2s; }
        .footerColumn ul li:hover { color: #3b82f6; }
        .brandCol .footerLogo { color: white; margin: 0 0 12px; font-size: 22px; }
        .brandDesc { line-height: 1.6; margin-bottom: 18px; font-size: 14px; }
        .socialIcons { display: flex; gap: 10px; }
        .socialIcons .icon {
          background: #1e293b; color: white; width: 34px; height: 34px;
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: bold; cursor: pointer;
          border: 1px solid #334155; transition: background 0.2s, transform 0.2s;
        }
        .socialIcons .icon:hover { background: #3b82f6; transform: translateY(-2px); }
        .newsletterCol p { line-height: 1.5; margin-bottom: 14px; font-size: 14px; }
        .newsletterForm { display: flex; gap: 8px; }
        .newsletterForm input {
          background: #1e293b; border: 1px solid #334155;
          padding: 10px 12px; border-radius: 8px; color: white;
          flex: 1; outline: none; font-size: 14px;
        }
        .newsletterForm input:focus { border-color: #3b82f6; }
        .newsletterForm button {
          background: #3b82f6; color: white; border: none;
          padding: 0 18px; border-radius: 8px; cursor: pointer;
          font-weight: 500; transition: background 0.2s;
        }
        .newsletterForm button:hover { background: #2563eb; }
        .footerDivider { border: 0; border-top: 1px solid #1e293b; margin: 40px 0 24px; }
        .footerBottom { display: flex; justify-content: space-between; align-items: center; font-size: 13px; }
        .footerBottom p { margin: 0; }
        .footerBottomLinks { display: flex; gap: 20px; }
        .footerBottomLinks span { cursor: pointer; }
        .footerBottomLinks span:hover { color: white; }

        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          .navbar { flex-wrap: wrap; height: auto; padding: 12px 16px; gap: 10px; }
          .navSearch { order: 3; width: 100%; max-width: 100%; }
          .navLinks button { padding: 8px 10px; font-size: 13px; }
          .filterBar { flex-direction: column; align-items: flex-start; }
          .filterRight { width: 100%; justify-content: space-between; }
          .productsGrid { padding: 20px 16px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
          .cartSidebar { width: 100%; }
          .footerGrid { grid-template-columns: 1fr 1fr; gap: 30px; }
          .priceFilter input[type="range"] { width: 80px; }
        }
        @media (max-width: 480px) {
          .productsGrid { grid-template-columns: 1fr; }
          .footerGrid { grid-template-columns: 1fr; }
          .footerBottom { flex-direction: column; gap: 12px; text-align: center; }
          .categories { gap: 6px; }
          .catBtn { padding: 6px 12px; font-size: 12px; }
        }
      `}</style>
    </div>
  );
}