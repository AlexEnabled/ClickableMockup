import React, { useState } from 'react';

// Pet Store Clickable Mockup/Prototype
// Based on course requirements: Skills Semester 3 - Week 9 Prototyping
// Design Principles applied: Hierarchy, Proximity, Contrast, Consistency, White Space

const PetStoreMockup = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFilters, setSelectedFilters] = useState({ inStock: false, brand: 'all' });
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonProducts, setComparisonProducts] = useState([]);

  // Product data
  const products = [
    { id: 1, name: 'Royal Canin Hondenvoer 12kg', category: 'hond', price: 48, rating: 4.5, reviews: 124, inStock: true, brand: 'Royal Canin', quality: 92, image: '🐕' },
    { id: 2, name: 'Purina Pro Plan 15kg', category: 'hond', price: 42, rating: 4.3, reviews: 89, inStock: true, brand: 'Purina', quality: 88, image: '🐕' },
    { id: 3, name: 'Eukanuba Adult 15kg', category: 'hond', price: 50, rating: 4.6, reviews: 156, inStock: true, brand: 'Eukanuba', quality: 94, image: '🐕' },
    { id: 4, name: 'Pedigree Hondenvoer 15kg', category: 'hond', price: 45, rating: 4.2, reviews: 67, inStock: false, brand: 'Pedigree', quality: 85, image: '🐕' },
    { id: 5, name: 'Royal Canin Kattenvoer 4kg', category: 'kat', price: 32, rating: 4.7, reviews: 203, inStock: true, brand: 'Royal Canin', quality: 95, image: '🐱' },
    { id: 6, name: 'Whiskas Adult 7kg', category: 'kat', price: 28, rating: 4.1, reviews: 45, inStock: true, brand: 'Whiskas', quality: 82, image: '🐱' },
    { id: 7, name: 'Tetra Premium Visvoer', category: 'vis', price: 12, rating: 4.8, reviews: 312, inStock: true, brand: 'Tetra', quality: 96, image: '🐠' },
    { id: 8, name: 'JBL NovoGrano Visvoer', category: 'vis', price: 15, rating: 4.4, reviews: 78, inStock: true, brand: 'JBL', quality: 90, image: '🐠' },
  ];

  const categories = [
    { id: 'all', name: 'Alle Producten', icon: '🏠' },
    { id: 'hond', name: 'Honden', icon: '🐕' },
    { id: 'kat', name: 'Katten', icon: '🐱' },
    { id: 'vis', name: 'Vissen', icon: '🐠' },
    { id: 'vogel', name: 'Vogels', icon: '🐦' },
    { id: 'knaagdier', name: 'Knaagdieren', icon: '🐹' },
  ];

  const brands = ['all', 'Royal Canin', 'Purina', 'Eukanuba', 'Pedigree', 'Whiskas', 'Tetra', 'JBL'];

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesStock = !selectedFilters.inStock || p.inStock;
    const matchesBrand = selectedFilters.brand === 'all' || p.brand === selectedFilters.brand;
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStock && matchesBrand && matchesSearch;
  });

  // Sort by quality for "best products"
  const sortedProducts = [...filteredProducts].sort((a, b) => b.quality - a.quality);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const toggleComparison = (product) => {
    if (comparisonProducts.find(p => p.id === product.id)) {
      setComparisonProducts(comparisonProducts.filter(p => p.id !== product.id));
    } else if (comparisonProducts.length < 3) {
      setComparisonProducts([...comparisonProducts, product]);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Styles
  const styles = {
    container: {
      fontFamily: "'Nunito', 'Segoe UI', sans-serif",
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      color: '#2d3436',
    },
    header: {
      background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
      padding: '0',
      boxShadow: '0 4px 20px rgba(46, 125, 50, 0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    },
    headerTop: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 40px',
      maxWidth: '1400px',
      margin: '0 auto',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: 'white',
      fontSize: '28px',
      fontWeight: '800',
      cursor: 'pointer',
      letterSpacing: '-0.5px',
    },
    searchContainer: {
      flex: 1,
      maxWidth: '500px',
      margin: '0 40px',
    },
    searchBox: {
      display: 'flex',
      alignItems: 'center',
      background: 'white',
      borderRadius: '50px',
      padding: '12px 24px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    searchInput: {
      border: 'none',
      outline: 'none',
      flex: 1,
      fontSize: '16px',
      background: 'transparent',
    },
    headerActions: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
    },
    cartButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(255,255,255,0.2)',
      border: 'none',
      borderRadius: '50px',
      padding: '12px 24px',
      color: 'white',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
    },
    cartBadge: {
      position: 'absolute',
      top: '-5px',
      right: '-5px',
      background: '#ff5722',
      color: 'white',
      borderRadius: '50%',
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: '700',
    },
    nav: {
      background: 'rgba(0,0,0,0.1)',
      padding: '0 40px',
    },
    navInner: {
      display: 'flex',
      gap: '8px',
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '12px 0',
      overflowX: 'auto',
    },
    navItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      borderRadius: '25px',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      whiteSpace: 'nowrap',
      fontSize: '15px',
      fontWeight: '500',
    },
    navItemActive: {
      background: 'rgba(255,255,255,0.25)',
    },
    main: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '30px 40px',
    },
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '20px',
      fontSize: '14px',
      color: '#666',
    },
    breadcrumbLink: {
      color: '#2e7d32',
      cursor: 'pointer',
      textDecoration: 'none',
    },
    pageTitle: {
      fontSize: '32px',
      fontWeight: '700',
      marginBottom: '8px',
      color: '#1a1a1a',
    },
    pageSubtitle: {
      fontSize: '16px',
      color: '#666',
      marginBottom: '30px',
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: '280px 1fr',
      gap: '30px',
    },
    sidebar: {
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      height: 'fit-content',
      position: 'sticky',
      top: '140px',
    },
    filterSection: {
      marginBottom: '24px',
    },
    filterTitle: {
      fontSize: '16px',
      fontWeight: '700',
      marginBottom: '16px',
      color: '#1a1a1a',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    filterOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '10px 0',
      cursor: 'pointer',
      fontSize: '14px',
      color: '#444',
      borderBottom: '1px solid #f0f0f0',
    },
    checkbox: {
      width: '20px',
      height: '20px',
      borderRadius: '4px',
      border: '2px solid #ddd',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
    },
    checkboxChecked: {
      background: '#2e7d32',
      borderColor: '#2e7d32',
      color: 'white',
    },
    select: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid #e0e0e0',
      fontSize: '14px',
      outline: 'none',
      cursor: 'pointer',
      background: 'white',
    },
    productGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '24px',
    },
    productCard: {
      background: 'white',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      position: 'relative',
    },
    productImage: {
      background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)',
      height: '180px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '64px',
      position: 'relative',
    },
    qualityBadge: {
      position: 'absolute',
      top: '12px',
      left: '12px',
      background: '#2e7d32',
      color: 'white',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    compareButton: {
      position: 'absolute',
      top: '12px',
      right: '12px',
      background: 'white',
      border: '2px solid #e0e0e0',
      borderRadius: '50%',
      width: '36px',
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: '16px',
      transition: 'all 0.2s ease',
    },
    compareButtonActive: {
      background: '#2e7d32',
      borderColor: '#2e7d32',
      color: 'white',
    },
    outOfStock: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: 'rgba(0,0,0,0.7)',
      color: 'white',
      padding: '8px 16px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
    },
    productInfo: {
      padding: '20px',
    },
    productName: {
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '8px',
      color: '#1a1a1a',
      lineHeight: '1.4',
    },
    productRating: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '12px',
      fontSize: '14px',
    },
    stars: {
      color: '#ffc107',
    },
    reviewCount: {
      color: '#888',
    },
    productPrice: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#2e7d32',
      marginBottom: '16px',
    },
    addToCartButton: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    addToCartButtonDisabled: {
      background: '#ccc',
      cursor: 'not-allowed',
    },
    comparisonBar: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'white',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.15)',
      padding: '16px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 100,
    },
    comparisonItems: {
      display: 'flex',
      gap: '16px',
    },
    comparisonItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: '#f5f5f5',
      padding: '8px 16px',
      borderRadius: '8px',
    },
    compareNowButton: {
      padding: '14px 32px',
      background: '#2e7d32',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
    },
    // Cart styles
    cartPage: {
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    },
    cartItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      padding: '20px 0',
      borderBottom: '1px solid #f0f0f0',
    },
    cartItemImage: {
      width: '80px',
      height: '80px',
      background: '#f5f5f5',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '40px',
    },
    cartItemInfo: {
      flex: 1,
    },
    cartItemName: {
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '4px',
    },
    cartItemPrice: {
      fontSize: '18px',
      fontWeight: '700',
      color: '#2e7d32',
    },
    quantityControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    quantityButton: {
      width: '36px',
      height: '36px',
      borderRadius: '8px',
      border: '2px solid #e0e0e0',
      background: 'white',
      fontSize: '18px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    removeButton: {
      color: '#e74c3c',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
    },
    cartSummary: {
      background: '#f8f9fa',
      borderRadius: '12px',
      padding: '24px',
      marginTop: '24px',
    },
    summaryRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '12px',
      fontSize: '15px',
    },
    summaryTotal: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '20px',
      fontWeight: '700',
      paddingTop: '16px',
      borderTop: '2px solid #e0e0e0',
      marginTop: '16px',
    },
    repeatDiscount: {
      background: '#e8f5e9',
      border: '2px solid #4caf50',
      borderRadius: '12px',
      padding: '16px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    checkoutButton: {
      width: '100%',
      padding: '18px',
      background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: '16px',
    },
    // Checkout styles
    checkoutPage: {
      display: 'grid',
      gridTemplateColumns: '1fr 400px',
      gap: '30px',
    },
    progressBar: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '40px',
      gap: '0',
    },
    progressStep: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    progressCircle: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
      fontSize: '16px',
    },
    progressCircleActive: {
      background: '#2e7d32',
      color: 'white',
    },
    progressCircleInactive: {
      background: '#e0e0e0',
      color: '#888',
    },
    progressCircleCompleted: {
      background: '#4caf50',
      color: 'white',
    },
    progressLine: {
      width: '80px',
      height: '4px',
      background: '#e0e0e0',
      margin: '0 8px',
    },
    progressLineActive: {
      background: '#4caf50',
    },
    stepLabel: {
      fontSize: '14px',
      fontWeight: '500',
      marginLeft: '4px',
    },
    formSection: {
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    },
    formTitle: {
      fontSize: '20px',
      fontWeight: '700',
      marginBottom: '24px',
    },
    formGroup: {
      marginBottom: '20px',
    },
    formLabel: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '8px',
      color: '#444',
    },
    formInput: {
      width: '100%',
      padding: '14px 16px',
      borderRadius: '10px',
      border: '2px solid #e0e0e0',
      fontSize: '15px',
      outline: 'none',
      transition: 'border-color 0.2s ease',
      boxSizing: 'border-box',
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
    },
    paymentOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '20px',
      border: '2px solid #e0e0e0',
      borderRadius: '12px',
      marginBottom: '12px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    paymentOptionSelected: {
      borderColor: '#2e7d32',
      background: '#f1f8e9',
    },
    paymentIcon: {
      fontSize: '32px',
    },
    orderSummary: {
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      height: 'fit-content',
      position: 'sticky',
      top: '140px',
    },
    nextStepButton: {
      width: '100%',
      padding: '18px',
      background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: '24px',
    },
    backButton: {
      width: '100%',
      padding: '14px',
      background: 'transparent',
      color: '#666',
      border: '2px solid #e0e0e0',
      borderRadius: '12px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '12px',
    },
    // Confirmation styles
    confirmationPage: {
      textAlign: 'center',
      maxWidth: '600px',
      margin: '0 auto',
      padding: '60px 20px',
    },
    successIcon: {
      width: '100px',
      height: '100px',
      background: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '50px',
      color: 'white',
      margin: '0 auto 30px',
    },
    confirmationTitle: {
      fontSize: '32px',
      fontWeight: '700',
      marginBottom: '16px',
      color: '#1a1a1a',
    },
    confirmationText: {
      fontSize: '16px',
      color: '#666',
      marginBottom: '30px',
      lineHeight: '1.6',
    },
    trackingBox: {
      background: '#f8f9fa',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '30px',
    },
    trackingLabel: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '8px',
    },
    trackingNumber: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#2e7d32',
    },
    deliveryInfo: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      padding: '20px',
      background: '#e3f2fd',
      borderRadius: '12px',
      marginBottom: '30px',
    },
    // Comparison modal styles
    comparisonModal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 200,
    },
    comparisonContent: {
      background: 'white',
      borderRadius: '20px',
      padding: '32px',
      maxWidth: '900px',
      width: '90%',
      maxHeight: '80vh',
      overflow: 'auto',
    },
    comparisonGrid: {
      display: 'grid',
      gridTemplateColumns: `repeat(${comparisonProducts.length}, 1fr)`,
      gap: '24px',
      marginTop: '24px',
    },
    comparisonCard: {
      textAlign: 'center',
      padding: '20px',
      background: '#f8f9fa',
      borderRadius: '16px',
    },
    comparisonAttribute: {
      padding: '12px 0',
      borderBottom: '1px solid #e0e0e0',
    },
    closeButton: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
    },
    emptyCart: {
      textAlign: 'center',
      padding: '60px 20px',
    },
    emptyCartIcon: {
      fontSize: '80px',
      marginBottom: '20px',
    },
  };

  // Render stars
  const renderStars = (rating) => {
    return '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
  };

  // Header component
  const Header = () => (
    <header style={styles.header}>
      <div style={styles.headerTop}>
        <div style={styles.logo} onClick={() => { setCurrentPage('home'); setSelectedCategory('all'); }}>
          <span style={{ fontSize: '36px' }}>🐾</span>
          <span>DierenWinkel</span>
        </div>
        
        <div style={styles.searchContainer}>
          <div style={styles.searchBox}>
            <span style={{ marginRight: '12px', color: '#888' }}>🔍</span>
            <input
              type="text"
              placeholder="Zoek producten... (bijv. hondenvoer, kattenvoer)"
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div style={styles.headerActions}>
          <button 
            style={styles.cartButton}
            onClick={() => setCurrentPage('cart')}
          >
            <span>🛒</span>
            <span>Winkelmand</span>
            {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
          </button>
        </div>
      </div>

      <nav style={styles.nav}>
        <div style={styles.navInner}>
          {categories.map(cat => (
            <div
              key={cat.id}
              style={{
                ...styles.navItem,
                ...(selectedCategory === cat.id ? styles.navItemActive : {})
              }}
              onClick={() => { setSelectedCategory(cat.id); setCurrentPage('home'); }}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      </nav>
    </header>
  );

  // Sidebar filters
  const Sidebar = () => (
    <aside style={styles.sidebar}>
      <div style={styles.filterSection}>
        <h3 style={styles.filterTitle}>🔧 Filters</h3>
        
        <div
          style={styles.filterOption}
          onClick={() => setSelectedFilters({ ...selectedFilters, inStock: !selectedFilters.inStock })}
        >
          <div style={{
            ...styles.checkbox,
            ...(selectedFilters.inStock ? styles.checkboxChecked : {})
          }}>
            {selectedFilters.inStock && '✓'}
          </div>
          <span>Alleen op voorraad</span>
        </div>
      </div>

      <div style={styles.filterSection}>
        <h3 style={styles.filterTitle}>🏷️ Merk</h3>
        <select
          style={styles.select}
          value={selectedFilters.brand}
          onChange={(e) => setSelectedFilters({ ...selectedFilters, brand: e.target.value })}
        >
          <option value="all">Alle merken</option>
          {brands.slice(1).map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      <div style={styles.filterSection}>
        <h3 style={styles.filterTitle}>📊 Sorteren op</h3>
        <select style={styles.select}>
          <option value="quality">Beste kwaliteit</option>
          <option value="price-low">Prijs (laag-hoog)</option>
          <option value="price-high">Prijs (hoog-laag)</option>
          <option value="rating">Hoogste beoordeling</option>
        </select>
      </div>

      <div style={{
        background: '#e8f5e9',
        borderRadius: '12px',
        padding: '16px',
        marginTop: '20px',
      }}>
        <div style={{ fontWeight: '700', marginBottom: '8px', color: '#2e7d32' }}>
          💡 Tip
        </div>
        <div style={{ fontSize: '13px', color: '#444', lineHeight: '1.5' }}>
          Producten zijn gesorteerd op kwaliteitsscore zodat je altijd de beste keuze maakt!
        </div>
      </div>
    </aside>
  );

  // Product card
  const ProductCard = ({ product }) => {
    const isComparing = comparisonProducts.find(p => p.id === product.id);
    
    return (
      <div style={styles.productCard}>
        <div style={{
          ...styles.productImage,
          opacity: product.inStock ? 1 : 0.6,
        }}>
          <span>{product.image}</span>
          <div style={styles.qualityBadge}>
            <span>⭐</span>
            <span>{product.quality}%</span>
          </div>
          <div
            style={{
              ...styles.compareButton,
              ...(isComparing ? styles.compareButtonActive : {})
            }}
            onClick={(e) => { e.stopPropagation(); toggleComparison(product); }}
          >
            {isComparing ? '✓' : '⚖️'}
          </div>
          {!product.inStock && (
            <div style={styles.outOfStock}>Niet op voorraad</div>
          )}
        </div>
        <div style={styles.productInfo}>
          <h3 style={styles.productName}>{product.name}</h3>
          <div style={styles.productRating}>
            <span style={styles.stars}>{renderStars(product.rating)}</span>
            <span style={styles.reviewCount}>({product.reviews} reviews)</span>
          </div>
          <div style={styles.productPrice}>€{product.price}</div>
          <button
            style={{
              ...styles.addToCartButton,
              ...(product.inStock ? {} : styles.addToCartButtonDisabled)
            }}
            onClick={() => product.inStock && addToCart(product)}
            disabled={!product.inStock}
          >
            <span>🛒</span>
            <span>{product.inStock ? 'In winkelmand' : 'Uitverkocht'}</span>
          </button>
        </div>
      </div>
    );
  };

  // Home/Products page
  const HomePage = () => (
    <>
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink} onClick={() => setCurrentPage('home')}>Home</span>
        <span>›</span>
        <span>{categories.find(c => c.id === selectedCategory)?.name}</span>
      </div>
      
      <h1 style={styles.pageTitle}>
        {categories.find(c => c.id === selectedCategory)?.icon} {categories.find(c => c.id === selectedCategory)?.name}
      </h1>
      <p style={styles.pageSubtitle}>
        {sortedProducts.length} producten gevonden • Gesorteerd op kwaliteit
      </p>

      <div style={styles.contentGrid}>
        <Sidebar />
        
        <div>
          {sortedProducts.length > 0 ? (
            <div style={styles.productGrid}>
              {sortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '16px' }}>
              <div style={{ fontSize: '60px', marginBottom: '20px' }}>🔍</div>
              <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Geen producten gevonden</h3>
              <p style={{ color: '#666' }}>Probeer andere filters of zoektermen</p>
            </div>
          )}
        </div>
      </div>

      {/* Comparison bar */}
      {comparisonProducts.length > 0 && (
        <div style={styles.comparisonBar}>
          <div style={styles.comparisonItems}>
            <span style={{ fontWeight: '600', marginRight: '16px' }}>Vergelijk ({comparisonProducts.length}/3):</span>
            {comparisonProducts.map(p => (
              <div key={p.id} style={styles.comparisonItem}>
                <span>{p.image}</span>
                <span style={{ fontSize: '14px' }}>{p.name.split(' ')[0]}</span>
                <button
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  onClick={() => toggleComparison(p)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            style={styles.compareNowButton}
            onClick={() => setShowComparison(true)}
          >
            Vergelijken →
          </button>
        </div>
      )}

      {/* Comparison modal */}
      {showComparison && (
        <div style={styles.comparisonModal} onClick={() => setShowComparison(false)}>
          <div style={{ ...styles.comparisonContent, position: 'relative' }} onClick={e => e.stopPropagation()}>
            <button style={styles.closeButton} onClick={() => setShowComparison(false)}>✕</button>
            <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Product Vergelijking</h2>
            <p style={{ color: '#666', marginBottom: '24px' }}>Vergelijk producten om de beste keuze te maken</p>
            
            <div style={styles.comparisonGrid}>
              {comparisonProducts.map(p => (
                <div key={p.id} style={styles.comparisonCard}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>{p.image}</div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>{p.name}</h3>
                  
                  <div style={styles.comparisonAttribute}>
                    <div style={{ color: '#888', fontSize: '13px' }}>Prijs</div>
                    <div style={{ fontSize: '20px', fontWeight: '700', color: '#2e7d32' }}>€{p.price}</div>
                  </div>
                  
                  <div style={styles.comparisonAttribute}>
                    <div style={{ color: '#888', fontSize: '13px' }}>Kwaliteitsscore</div>
                    <div style={{ fontSize: '18px', fontWeight: '700' }}>{p.quality}%</div>
                  </div>
                  
                  <div style={styles.comparisonAttribute}>
                    <div style={{ color: '#888', fontSize: '13px' }}>Beoordeling</div>
                    <div><span style={styles.stars}>{renderStars(p.rating)}</span> ({p.reviews})</div>
                  </div>
                  
                  <div style={styles.comparisonAttribute}>
                    <div style={{ color: '#888', fontSize: '13px' }}>Voorraad</div>
                    <div style={{ color: p.inStock ? '#4caf50' : '#e74c3c' }}>
                      {p.inStock ? '✓ Op voorraad' : '✕ Niet op voorraad'}
                    </div>
                  </div>

                  <button
                    style={{
                      ...styles.addToCartButton,
                      marginTop: '16px',
                      ...(p.inStock ? {} : styles.addToCartButtonDisabled)
                    }}
                    onClick={() => { if(p.inStock) { addToCart(p); setShowComparison(false); }}}
                    disabled={!p.inStock}
                  >
                    {p.inStock ? 'Toevoegen' : 'Uitverkocht'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );

  // Cart page
  const CartPage = () => (
    <>
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink} onClick={() => setCurrentPage('home')}>Home</span>
        <span>›</span>
        <span>Winkelmand</span>
      </div>

      <h1 style={styles.pageTitle}>🛒 Winkelmand</h1>
      <p style={styles.pageSubtitle}>{cartCount} artikel(en) in je winkelmand</p>

      {cart.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '30px' }}>
          <div style={styles.cartPage}>
            {cart.map(item => (
              <div key={item.id} style={styles.cartItem}>
                <div style={styles.cartItemImage}>{item.image}</div>
                <div style={styles.cartItemInfo}>
                  <div style={styles.cartItemName}>{item.name}</div>
                  <div style={{ color: '#888', fontSize: '14px' }}>{item.brand}</div>
                </div>
                <div style={styles.quantityControl}>
                  <button
                    style={styles.quantityButton}
                    onClick={() => {
                      if (item.quantity > 1) {
                        setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i));
                      }
                    }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: '600', minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                  <button
                    style={styles.quantityButton}
                    onClick={() => setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))}
                  >
                    +
                  </button>
                </div>
                <div style={styles.cartItemPrice}>€{(item.price * item.quantity).toFixed(2)}</div>
                <button style={styles.removeButton} onClick={() => removeFromCart(item.id)}>
                  🗑️ Verwijderen
                </button>
              </div>
            ))}
          </div>

          <div>
            <div style={styles.repeatDiscount}>
              <span style={{ fontSize: '24px' }}>🔄</span>
              <div>
                <div style={{ fontWeight: '700', color: '#2e7d32' }}>Herhaalkorting beschikbaar!</div>
                <div style={{ fontSize: '13px', color: '#666' }}>Bestel dit product maandelijks en ontvang 10% korting</div>
              </div>
            </div>

            <div style={styles.orderSummary}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Overzicht</h3>
              
              <div style={styles.summaryRow}>
                <span>Subtotaal</span>
                <span>€{cartTotal.toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Verzendkosten</span>
                <span style={{ color: cartTotal >= 50 ? '#4caf50' : 'inherit' }}>
                  {cartTotal >= 50 ? 'Gratis' : '€4,95'}
                </span>
              </div>
              {cartTotal < 50 && (
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '12px' }}>
                  Nog €{(50 - cartTotal).toFixed(2)} voor gratis verzending
                </div>
              )}
              
              <div style={styles.summaryTotal}>
                <span>Totaal</span>
                <span style={{ color: '#2e7d32' }}>€{(cartTotal + (cartTotal >= 50 ? 0 : 4.95)).toFixed(2)}</span>
              </div>

              <button
                style={styles.checkoutButton}
                onClick={() => { setCurrentPage('checkout'); setCheckoutStep(1); }}
              >
                Naar betalen →
              </button>

              <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#888' }}>
                🔒 Veilig betalen met iDEAL, Klarna of creditcard
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={styles.emptyCart}>
          <div style={styles.emptyCartIcon}>🛒</div>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Je winkelmand is leeg</h2>
          <p style={{ color: '#666', marginBottom: '24px' }}>Voeg producten toe om te beginnen met winkelen</p>
          <button
            style={{ ...styles.addToCartButton, width: 'auto', padding: '16px 32px' }}
            onClick={() => setCurrentPage('home')}
          >
            Bekijk producten
          </button>
        </div>
      )}
    </>
  );

  // Checkout page
  const CheckoutPage = () => {
    const [selectedPayment, setSelectedPayment] = useState('ideal');
    
    return (
      <>
        <div style={styles.breadcrumb}>
          <span style={styles.breadcrumbLink} onClick={() => setCurrentPage('home')}>Home</span>
          <span>›</span>
          <span style={styles.breadcrumbLink} onClick={() => setCurrentPage('cart')}>Winkelmand</span>
          <span>›</span>
          <span>Afrekenen</span>
        </div>

        <h1 style={styles.pageTitle}>💳 Afrekenen</h1>

        {/* Progress bar - 3 stappen */}
        <div style={styles.progressBar}>
          <div style={styles.progressStep}>
            <div style={{
              ...styles.progressCircle,
              ...(checkoutStep >= 1 ? (checkoutStep > 1 ? styles.progressCircleCompleted : styles.progressCircleActive) : styles.progressCircleInactive)
            }}>
              {checkoutStep > 1 ? '✓' : '1'}
            </div>
            <span style={styles.stepLabel}>Gegevens</span>
          </div>
          
          <div style={{ ...styles.progressLine, ...(checkoutStep > 1 ? styles.progressLineActive : {}) }} />
          
          <div style={styles.progressStep}>
            <div style={{
              ...styles.progressCircle,
              ...(checkoutStep >= 2 ? (checkoutStep > 2 ? styles.progressCircleCompleted : styles.progressCircleActive) : styles.progressCircleInactive)
            }}>
              {checkoutStep > 2 ? '✓' : '2'}
            </div>
            <span style={styles.stepLabel}>Betaling</span>
          </div>
          
          <div style={{ ...styles.progressLine, ...(checkoutStep > 2 ? styles.progressLineActive : {}) }} />
          
          <div style={styles.progressStep}>
            <div style={{
              ...styles.progressCircle,
              ...(checkoutStep >= 3 ? styles.progressCircleActive : styles.progressCircleInactive)
            }}>
              3
            </div>
            <span style={styles.stepLabel}>Bevestiging</span>
          </div>
        </div>

        <div style={styles.checkoutPage}>
          <div style={styles.formSection}>
            {checkoutStep === 1 && (
              <>
                <h2 style={styles.formTitle}>📍 Bezorggegevens</h2>
                
                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Voornaam *</label>
                    <input type="text" style={styles.formInput} placeholder="Jan" />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Achternaam *</label>
                    <input type="text" style={styles.formInput} placeholder="Jansen" />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>E-mailadres *</label>
                  <input type="email" style={styles.formInput} placeholder="jan@voorbeeld.nl" />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Telefoonnummer</label>
                  <input type="tel" style={styles.formInput} placeholder="06-12345678" />
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Postcode *</label>
                    <input type="text" style={styles.formInput} placeholder="1234 AB" />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Huisnummer *</label>
                    <input type="text" style={styles.formInput} placeholder="123" />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Straat</label>
                  <input type="text" style={styles.formInput} placeholder="Wordt automatisch ingevuld" disabled />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Plaats</label>
                  <input type="text" style={styles.formInput} placeholder="Wordt automatisch ingevuld" disabled />
                </div>

                <button style={styles.nextStepButton} onClick={() => setCheckoutStep(2)}>
                  Naar betaling →
                </button>
                <button style={styles.backButton} onClick={() => setCurrentPage('cart')}>
                  ← Terug naar winkelmand
                </button>
              </>
            )}

            {checkoutStep === 2 && (
              <>
                <h2 style={styles.formTitle}>💳 Betaalmethode</h2>
                <p style={{ color: '#666', marginBottom: '24px' }}>Kies je gewenste betaalmethode</p>

                <div
                  style={{
                    ...styles.paymentOption,
                    ...(selectedPayment === 'ideal' ? styles.paymentOptionSelected : {})
                  }}
                  onClick={() => setSelectedPayment('ideal')}
                >
                  <div style={styles.paymentIcon}>🏦</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>iDEAL</div>
                    <div style={{ fontSize: '13px', color: '#666' }}>Direct betalen via je eigen bank</div>
                  </div>
                  {selectedPayment === 'ideal' && <span style={{ marginLeft: 'auto', color: '#2e7d32' }}>✓</span>}
                </div>

                <div
                  style={{
                    ...styles.paymentOption,
                    ...(selectedPayment === 'klarna' ? styles.paymentOptionSelected : {})
                  }}
                  onClick={() => setSelectedPayment('klarna')}
                >
                  <div style={styles.paymentIcon}>💜</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>Klarna</div>
                    <div style={{ fontSize: '13px', color: '#666' }}>Achteraf betalen of in termijnen</div>
                  </div>
                  {selectedPayment === 'klarna' && <span style={{ marginLeft: 'auto', color: '#2e7d32' }}>✓</span>}
                </div>

                <div
                  style={{
                    ...styles.paymentOption,
                    ...(selectedPayment === 'creditcard' ? styles.paymentOptionSelected : {})
                  }}
                  onClick={() => setSelectedPayment('creditcard')}
                >
                  <div style={styles.paymentIcon}>💳</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>Creditcard</div>
                    <div style={{ fontSize: '13px', color: '#666' }}>Visa, Mastercard, American Express</div>
                  </div>
                  {selectedPayment === 'creditcard' && <span style={{ marginLeft: 'auto', color: '#2e7d32' }}>✓</span>}
                </div>

                <div
                  style={{
                    ...styles.paymentOption,
                    ...(selectedPayment === 'paypal' ? styles.paymentOptionSelected : {})
                  }}
                  onClick={() => setSelectedPayment('paypal')}
                >
                  <div style={styles.paymentIcon}>🅿️</div>
                  <div>
                    <div style={{ fontWeight: '600' }}>PayPal</div>
                    <div style={{ fontSize: '13px', color: '#666' }}>Betaal met je PayPal account</div>
                  </div>
                  {selectedPayment === 'paypal' && <span style={{ marginLeft: 'auto', color: '#2e7d32' }}>✓</span>}
                </div>

                <button style={styles.nextStepButton} onClick={() => setCheckoutStep(3)}>
                  Bestelling plaatsen →
                </button>
                <button style={styles.backButton} onClick={() => setCheckoutStep(1)}>
                  ← Terug naar gegevens
                </button>
              </>
            )}

            {checkoutStep === 3 && (
              <div style={styles.confirmationPage}>
                <div style={styles.successIcon}>✓</div>
                <h2 style={styles.confirmationTitle}>Bedankt voor je bestelling!</h2>
                <p style={styles.confirmationText}>
                  Je bestelling is succesvol geplaatst. Je ontvangt een bevestiging per e-mail met alle details.
                </p>

                <div style={styles.trackingBox}>
                  <div style={styles.trackingLabel}>Bestelnummer</div>
                  <div style={styles.trackingNumber}>#DW-2024-{Math.floor(Math.random() * 10000)}</div>
                </div>

                <div style={styles.deliveryInfo}>
                  <span style={{ fontSize: '24px' }}>📦</span>
                  <div>
                    <div style={{ fontWeight: '600' }}>Verwachte levering</div>
                    <div style={{ fontSize: '14px' }}>Binnen 1-2 werkdagen</div>
                  </div>
                </div>

                <div style={{ background: '#f1f8e9', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span>📧</span>
                    <span style={{ fontWeight: '600' }}>Track & Trace</span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
                    Je ontvangt een e-mail met de Track & Trace code zodra je bestelling is verzonden.
                  </p>
                </div>

                <button
                  style={{ ...styles.addToCartButton, padding: '16px 32px' }}
                  onClick={() => { setCurrentPage('home'); setCart([]); setCheckoutStep(1); }}
                >
                  Verder winkelen
                </button>
              </div>
            )}
          </div>

          {checkoutStep !== 3 && (
            <div style={styles.orderSummary}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Je bestelling</h3>
              
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '12px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f0f0f0' }}>
                  <div style={{ width: '50px', height: '50px', background: '#f5f5f5', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                    {item.image}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{item.name}</div>
                    <div style={{ fontSize: '13px', color: '#888' }}>Aantal: {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: '600' }}>€{(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}

              <div style={styles.summaryRow}>
                <span>Subtotaal</span>
                <span>€{cartTotal.toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Verzendkosten</span>
                <span style={{ color: cartTotal >= 50 ? '#4caf50' : 'inherit' }}>
                  {cartTotal >= 50 ? 'Gratis' : '€4,95'}
                </span>
              </div>
              
              <div style={styles.summaryTotal}>
                <span>Totaal</span>
                <span style={{ color: '#2e7d32' }}>€{(cartTotal + (cartTotal >= 50 ? 0 : 4.95)).toFixed(2)}</span>
              </div>

              <div style={{ marginTop: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '10px', fontSize: '13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span>🔒</span>
                  <span style={{ fontWeight: '600' }}>Veilig betalen</span>
                </div>
                <p style={{ color: '#666', margin: 0 }}>
                  Je gegevens worden versleuteld verzonden via een beveiligde verbinding.
                </p>
              </div>
            </div>
          )}
        </div>
      </>
    );
  };

  // Main render
  return (
    <div style={styles.container}>
      <Header />
      <main style={styles.main}>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'checkout' && <CheckoutPage />}
      </main>
      
      {/* Footer */}
      <footer style={{
        background: '#2d3436',
        color: 'white',
        padding: '40px',
        marginTop: '60px',
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🐾</span> DierenWinkel
            </div>
            <p style={{ color: '#999', fontSize: '14px', lineHeight: '1.6' }}>
              De beste producten voor jouw huisdier, geselecteerd op kwaliteit.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Klantenservice</h4>
            <div style={{ color: '#999', fontSize: '14px', lineHeight: '2' }}>
              <div>Contact</div>
              <div>Veelgestelde vragen</div>
              <div>Verzending & retour</div>
              <div>Bestellingen volgen</div>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Over ons</h4>
            <div style={{ color: '#999', fontSize: '14px', lineHeight: '2' }}>
              <div>Ons verhaal</div>
              <div>Fysieke winkel</div>
              <div>Kwaliteitsgarantie</div>
              <div>Vacatures</div>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Betaalmethodes</h4>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ background: '#444', padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}>iDEAL</span>
              <span style={{ background: '#444', padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}>Klarna</span>
              <span style={{ background: '#444', padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}>Visa</span>
              <span style={{ background: '#444', padding: '8px 16px', borderRadius: '8px', fontSize: '14px' }}>PayPal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PetStoreMockup;
