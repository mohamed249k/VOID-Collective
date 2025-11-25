// VOID E-commerce Website - JavaScript

// Product Data
const products = [
    {
        id: 1,
        title: "Minimalist Oversized T-Shirt",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80",
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1015&q=80"
        ],
        description: "Our signature oversized t-shirt crafted from premium organic cotton. Features a relaxed fit, dropped shoulders, and a minimalist design that pairs perfectly with any bottom.",
        price: 45.00,
        category: "men",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["black", "white", "gray"],
        rating: 4.8,
        tags: ["minimalist", "oversized", "casual", "cotton"],
        featured: true,
        new: false
    },
    {
        id: 2,
        title: "Structured Blazer",
        images: [
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1036&q=80",
            "https://images.unsplash.com/photo-1593030103066-0093718efeb9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
        ],
        description: "A timeless structured blazer with a modern silhouette. Made from sustainable wool blend with notched lapels and functional pockets.",
        price: 189.00,
        category: "women",
        sizes: ["XS", "S", "M", "L"],
        colors: ["black", "navy", "gray"],
        rating: 4.9,
        tags: ["blazer", "structured", "formal", "wool"],
        featured: true,
        new: true
    },
    {
        id: 3,
        title: "High-Waisted Trousers",
        images: [
            "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=715&q=80",
            "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
        ],
        description: "Elegant high-waisted trousers with a tailored fit. Crafted from breathable stretch fabric that maintains its shape throughout the day.",
        price: 120.00,
        category: "women",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["black", "navy", "gray"],
        rating: 4.7,
        tags: ["trousers", "high-waisted", "tailored", "office"],
        featured: false,
        new: true
    },
    {
        id: 4,
        title: "Classic Denim Jacket",
        images: [
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1604644401890-0bd678c83788?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        ],
        description: "A timeless denim jacket made from premium organic cotton. Features a regular fit, metal buttons, and functional pockets.",
        price: 95.00,
        category: "men",
        sizes: ["S", "M", "L", "XL"],
        colors: ["blue", "black"],
        rating: 4.6,
        tags: ["denim", "jacket", "casual", "cotton"],
        featured: true,
        new: false
    },
    {
        id: 5,
        title: "Silk Slip Dress",
        images: [
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
            "https://images.unsplash.com/photo-1566479179816-d0efa6d32b41?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1566479179816-d0efa6d32b41?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
        ],
        description: "An elegant silk slip dress with a bias cut that drapes beautifully. Features adjustable spaghetti straps and a delicate lace trim.",
        price: 165.00,
        category: "women",
        sizes: ["XS", "S", "M", "L"],
        colors: ["black", "navy", "green"],
        rating: 4.9,
        tags: ["dress", "silk", "evening", "elegant"],
        featured: false,
        new: true
    },
    {
        id: 6,
        title: "Wool Beanie",
        images: [
            "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1072&q=80",
            "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
        ],
        description: "A cozy wool beanie made from merino wool. Features a ribbed knit and a comfortable fit that works for all head sizes.",
        price: 35.00,
        category: "accessories",
        sizes: ["One Size"],
        colors: ["black", "gray", "navy"],
        rating: 4.5,
        tags: ["beanie", "wool", "winter", "accessory"],
        featured: false,
        new: false
    },
    {
        id: 7,
        title: "Leather Crossbody Bag",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80"
        ],
        description: "A minimalist leather crossbody bag with an adjustable strap. Features multiple compartments and a secure magnetic closure.",
        price: 145.00,
        category: "accessories",
        sizes: ["One Size"],
        colors: ["black", "brown"],
        rating: 4.8,
        tags: ["bag", "leather", "crossbody", "accessory"],
        featured: true,
        new: false
    },
    {
        id: 8,
        title: "Cashmere Sweater",
        images: [
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=705&q=80",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=705&q=80"
        ],
        description: "A luxurious cashmere sweater with a relaxed fit. Made from 100% Mongolian cashmere for exceptional softness and warmth.",
        price: 225.00,
        category: "women",
        sizes: ["XS", "S", "M", "L"],
        colors: ["gray", "navy", "green"],
        rating: 4.9,
        tags: ["sweater", "cashmere", "luxury", "winter"],
        featured: true,
        new: false
    },
    {
        id: 9,
        title: "Tailored Chino Pants",
        images: [
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
        ],
        description: "Versatile chino pants with a modern tailored fit. Made from durable cotton twill that maintains its shape wear after wear.",
        price: 85.00,
        category: "men",
        sizes: ["30", "32", "34", "36", "38"],
        colors: ["khaki", "navy", "gray"],
        rating: 4.6,
        tags: ["pants", "chino", "casual", "cotton"],
        featured: false,
        new: true
    },
    {
        id: 10,
        title: "Linen Button-Down Shirt",
        images: [
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
        ],
        description: "A breathable linen button-down shirt perfect for warm weather. Features a relaxed fit and natural texture that improves with wear.",
        price: 75.00,
        category: "men",
        sizes: ["S", "M", "L", "XL"],
        colors: ["white", "blue", "green"],
        rating: 4.7,
        tags: ["shirt", "linen", "summer", "casual"],
        featured: false,
        new: false
    },
    {
        id: 11,
        title: "Midi A-Line Skirt",
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1014&q=80",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1014&q=80",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1014&q=80"
        ],
        description: "A elegant midi A-line skirt with a hidden side zipper. Made from premium twill that drapes beautifully and resists wrinkles.",
        price: 98.00,
        category: "women",
        sizes: ["XS", "S", "M", "L"],
        colors: ["black", "navy", "gray"],
        rating: 4.8,
        tags: ["skirt", "midi", "a-line", "office"],
        featured: false,
        new: true
    },
    {
        id: 12,
        title: "Minimalist Sneakers",
        images: [
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80"
        ],
        description: "Clean, minimalist sneakers made from sustainable materials. Features a comfortable memory foam insole and durable rubber outsole.",
        price: 120.00,
        category: "accessories",
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["white", "black"],
        rating: 4.7,
        tags: ["sneakers", "shoes", "minimalist", "casual"],
        featured: true,
        new: false
    }
];

// App State
const state = {
    currentSection: 'home',
    products: products,
    filteredProducts: [...products],
    cart: [],
    wishlist: [],
    currentPage: 1,
    productsPerPage: 9,
    currentFilters: {
        categories: [],
        priceRange: { min: 0, max: 1000 },
        sizes: [],
        colors: []
    },
    currentSort: 'default',
    searchQuery: '',
    theme: 'light'
};

// DOM Elements
const elements = {
    // Sections
    sections: document.querySelectorAll('.section'),
    
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    nav: document.querySelector('.nav'),
    
    // Header Actions
    searchToggle: document.getElementById('searchToggle'),
    searchBar: document.getElementById('searchBar'),
    searchInput: document.getElementById('searchInput'),
    searchClose: document.getElementById('searchClose'),
    themeToggle: document.getElementById('themeToggle'),
    wishlistToggle: document.getElementById('wishlistToggle'),
    wishlistCount: document.getElementById('wishlistCount'),
    cartToggle: document.getElementById('cartToggle'),
    cartCount: document.getElementById('cartCount'),
    
    // Hero Slider
    heroSlides: document.querySelectorAll('.hero-slide'),
    heroPrev: document.querySelector('.hero-prev'),
    heroNext: document.querySelector('.hero-next'),
    heroIndicators: document.querySelectorAll('.hero-indicator'),
    
    // Product Grids
    bestSellersGrid: document.getElementById('bestSellersGrid'),
    newArrivalsGrid: document.getElementById('newArrivalsGrid'),
    shopProductsGrid: document.getElementById('shopProductsGrid'),
    
    // Shop Controls
    filtersToggle: document.getElementById('filtersToggle'),
    filtersSidebar: document.getElementById('filtersSidebar'),
    filtersClose: document.getElementById('filtersClose'),
    sortSelect: document.getElementById('sortSelect'),
    categoryFilters: document.querySelectorAll('.category-filter'),
    priceMin: document.getElementById('priceMin'),
    priceMax: document.getElementById('priceMax'),
    applyPriceFilter: document.getElementById('applyPriceFilter'),
    sizeOptions: document.querySelectorAll('.size-option'),
    colorOptions: document.querySelectorAll('.color-option'),
    applyFilters: document.getElementById('applyFilters'),
    clearFilters: document.getElementById('clearFilters'),
    
    // Pagination
    pagination: document.getElementById('pagination'),
    
    // Product Details
    productDetailsContent: document.getElementById('productDetailsContent'),
    productBreadcrumb: document.getElementById('productBreadcrumb'),
    
    // Wishlist
    wishlistContent: document.getElementById('wishlistContent'),
    
    // Cart
    cartContent: document.getElementById('cartContent'),
    
    // Checkout
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutItems: document.getElementById('checkoutItems'),
    checkoutSubtotal: document.getElementById('checkoutSubtotal'),
    checkoutTotal: document.getElementById('checkoutTotal'),
    
    // Newsletter
    newsletterForm: document.getElementById('newsletterForm'),
    footerNewsletter: document.getElementById('footerNewsletter'),
    
    // Contact Form
    contactForm: document.getElementById('contactForm'),
    
    // FAQ
    faqQuestions: document.querySelectorAll('.faq-question'),
    
    // Modals
    quickViewModal: document.getElementById('quickViewModal'),
    quickViewContent: document.getElementById('quickViewContent'),
    quickViewClose: document.getElementById('quickViewClose'),
    sizeChartModal: document.getElementById('sizeChartModal'),
    sizeChartClose: document.getElementById('sizeChartClose'),
    successModal: document.getElementById('successModal'),
    successClose: document.getElementById('successClose'),
    successTitle: document.getElementById('successTitle'),
    successMessage: document.getElementById('successMessage'),
    successButton: document.getElementById('successButton'),
    
    // Loading
    loadingOverlay: document.getElementById('loadingOverlay')
};

// Initialize App
function init() {
    // Load saved state from localStorage
    loadState();
    
    // Set up event listeners
    setupEventListeners();
    
    // Render initial content
    renderHomeContent();
    renderShopContent();
    updateHeaderCounts();
    
    // Show home section
    showSection('home');
}

// Load State from LocalStorage
function loadState() {
    const savedCart = localStorage.getItem('voidCart');
    const savedWishlist = localStorage.getItem('voidWishlist');
    const savedTheme = localStorage.getItem('voidTheme');
    const savedNewsletter = localStorage.getItem('voidNewsletter');
    
    if (savedCart) {
        state.cart = JSON.parse(savedCart);
    }
    
    if (savedWishlist) {
        state.wishlist = JSON.parse(savedWishlist);
    }
    
    if (savedTheme) {
        state.theme = savedTheme;
        document.documentElement.setAttribute('data-theme', state.theme);
    }
    
    if (savedNewsletter) {
        // Could use this to show different messaging to subscribed users
    }
}

// Save State to LocalStorage
function saveState() {
    localStorage.setItem('voidCart', JSON.stringify(state.cart));
    localStorage.setItem('voidWishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('voidTheme', state.theme);
}

// Set Up Event Listeners
function setupEventListeners() {
    // Navigation
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('data-section');
            const category = e.target.getAttribute('data-category');
            
            if (category) {
                // If category is specified, apply filter and show shop
                applyCategoryFilter(category);
                showSection('shop');
            } else {
                showSection(section);
            }
            
            // Close mobile menu if open
            elements.nav.classList.remove('active');
            elements.mobileMenuToggle.classList.remove('active');
        });
    });
    
    // Mobile Menu Toggle
    elements.mobileMenuToggle.addEventListener('click', () => {
        elements.nav.classList.toggle('active');
        elements.mobileMenuToggle.classList.toggle('active');
    });
    
    // Search Toggle
    elements.searchToggle.addEventListener('click', () => {
        elements.searchBar.classList.add('active');
        elements.searchInput.focus();
    });
    
    elements.searchClose.addEventListener('click', () => {
        elements.searchBar.classList.remove('active');
        state.searchQuery = '';
        elements.searchInput.value = '';
        applyFiltersAndSort();
    });
    
    elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        applyFiltersAndSort();
    });
    
    // Theme Toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Wishlist Toggle
    elements.wishlistToggle.addEventListener('click', () => {
        showSection('wishlist');
    });
    
    // Cart Toggle
    elements.cartToggle.addEventListener('click', () => {
        showSection('cart');
    });
    
    // Hero Slider
    elements.heroPrev.addEventListener('click', prevHeroSlide);
    elements.heroNext.addEventListener('click', nextHeroSlide);
    
    elements.heroIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            setHeroSlide(index);
        });
    });
    
    // Auto advance hero slides
    setInterval(nextHeroSlide, 5000);
    
    // Shop Controls
    elements.filtersToggle.addEventListener('click', () => {
        elements.filtersSidebar.classList.add('active');
    });
    
    elements.filtersClose.addEventListener('click', () => {
        elements.filtersSidebar.classList.remove('active');
    });
    
    elements.sortSelect.addEventListener('change', (e) => {
        state.currentSort = e.target.value;
        applyFiltersAndSort();
    });
    
    // Category Filters
    elements.categoryFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            updateCategoryFilters();
        });
    });
    
    // Price Filter
    elements.applyPriceFilter.addEventListener('click', () => {
        const min = parseFloat(elements.priceMin.value) || 0;
        const max = parseFloat(elements.priceMax.value) || 1000;
        
        if (min <= max) {
            state.currentFilters.priceRange = { min, max };
            applyFiltersAndSort();
        }
    });
    
    // Size Filters
    elements.sizeOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.target.classList.toggle('active');
            updateSizeFilters();
        });
    });
    
    // Color Filters
    elements.colorOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.target.classList.toggle('active');
            updateColorFilters();
        });
    });
    
    // Apply Filters
    elements.applyFilters.addEventListener('click', () => {
        applyFiltersAndSort();
        elements.filtersSidebar.classList.remove('active');
    });
    
    // Clear Filters
    elements.clearFilters.addEventListener('click', clearFilters);
    
    // Newsletter Forms
    elements.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    elements.footerNewsletter.addEventListener('submit', handleNewsletterSubmit);
    
    // Contact Form
    elements.contactForm.addEventListener('submit', handleContactSubmit);
    
    // Checkout Form
    elements.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    
    // FAQ Toggles
    elements.faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            question.classList.toggle('active');
            answer.classList.toggle('active');
        });
    });
    
    // Modal Closes
    elements.quickViewClose.addEventListener('click', () => {
        elements.quickViewModal.classList.remove('active');
    });
    
    elements.sizeChartClose.addEventListener('click', () => {
        elements.sizeChartModal.classList.remove('active');
    });
    
    elements.successClose.addEventListener('click', () => {
        elements.successModal.classList.remove('active');
    });
    
    elements.successButton.addEventListener('click', () => {
        elements.successModal.classList.remove('active');
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
}

// Show Section
function showSection(sectionName) {
    // Hide all sections
    elements.sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Update nav links
    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        }
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Render section-specific content
        switch(sectionName) {
            case 'home':
                renderHomeContent();
                break;
            case 'shop':
                renderShopContent();
                break;
            case 'wishlist':
                renderWishlistContent();
                break;
            case 'cart':
                renderCartContent();
                break;
            case 'checkout':
                renderCheckoutContent();
                break;
        }
    }
    
    state.currentSection = sectionName;
    
    // Close mobile menu if open
    elements.nav.classList.remove('active');
    elements.mobileMenuToggle.classList.remove('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Hero Slider Functions
let currentHeroSlide = 0;

function setHeroSlide(index) {
    elements.heroSlides[currentHeroSlide].classList.remove('active');
    elements.heroIndicators[currentHeroSlide].classList.remove('active');
    
    currentHeroSlide = index;
    
    elements.heroSlides[currentHeroSlide].classList.add('active');
    elements.heroIndicators[currentHeroSlide].classList.add('active');
}

function nextHeroSlide() {
    const nextIndex = (currentHeroSlide + 1) % elements.heroSlides.length;
    setHeroSlide(nextIndex);
}

function prevHeroSlide() {
    const prevIndex = (currentHeroSlide - 1 + elements.heroSlides.length) % elements.heroSlides.length;
    setHeroSlide(prevIndex);
}

// Theme Toggle
function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    saveState();
}

// Update Header Counts
function updateHeaderCounts() {
    elements.wishlistCount.textContent = state.wishlist.length;
    elements.cartCount.textContent = state.cart.reduce((total, item) => total + item.quantity, 0);
}

// Render Home Content
function renderHomeContent() {
    renderBestSellers();
    renderNewArrivals();
}

// Render Best Sellers
function renderBestSellers() {
    const bestSellers = state.products.filter(product => product.featured);
    renderProductGrid(elements.bestSellersGrid, bestSellers.slice(0, 4));
}

// Render New Arrivals
function renderNewArrivals() {
    const newArrivals = state.products.filter(product => product.new);
    renderProductGrid(elements.newArrivalsGrid, newArrivals.slice(0, 4));
}

// Render Shop Content
function renderShopContent() {
    applyFiltersAndSort();
    renderPagination();
}

// Apply Filters and Sort
function applyFiltersAndSort() {
    // Start with all products
    let filtered = [...state.products];
    
    // Apply search filter
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(product => 
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    // Apply category filters
    if (state.currentFilters.categories.length > 0) {
        filtered = filtered.filter(product => 
            state.currentFilters.categories.includes(product.category)
        );
    }
    
    // Apply price filter
    filtered = filtered.filter(product => 
        product.price >= state.currentFilters.priceRange.min &&
        product.price <= state.currentFilters.priceRange.max
    );
    
    // Apply size filters
    if (state.currentFilters.sizes.length > 0) {
        filtered = filtered.filter(product => 
            state.currentFilters.sizes.some(size => product.sizes.includes(size))
        );
    }
    
    // Apply color filters
    if (state.currentFilters.colors.length > 0) {
        filtered = filtered.filter(product => 
            state.currentFilters.colors.some(color => product.colors.includes(color))
        );
    }
    
    // Apply sorting
    switch(state.currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            // Assuming newer products have higher IDs
            filtered.sort((a, b) => b.id - a.id);
            break;
        default:
            // Default sorting (by ID or featured)
            break;
    }
    
    state.filteredProducts = filtered;
    state.currentPage = 1;
    
    renderProductGrid(elements.shopProductsGrid, getCurrentPageProducts());
    renderPagination();
}

// Get Current Page Products
function getCurrentPageProducts() {
    const startIndex = (state.currentPage - 1) * state.productsPerPage;
    const endIndex = startIndex + state.productsPerPage;
    return state.filteredProducts.slice(startIndex, endIndex);
}

// Render Product Grid
function renderProductGrid(container, products) {
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 12V20H4V4H12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M9 15L12 12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 12V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h2>No products found</h2>
                <p>Try adjusting your filters or search terms</p>
                <button class="btn btn-primary" id="clearFiltersFromEmpty">Clear Filters</button>
            </div>
        `;
        
        // Add event listener to clear filters button
        const clearFiltersBtn = document.getElementById('clearFiltersFromEmpty');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', clearFilters);
        }
        
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.title}">
                <div class="product-actions">
                    <button class="product-action quick-view-btn" data-id="${product.id}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <button class="product-action wishlist-btn" data-id="${product.id}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39465C21.7563 5.72719 21.351 5.12076 20.84 4.61Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${renderRatingStars(product.rating)}
                    <span>(${product.rating})</span>
                </div>
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to product buttons
    container.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.getAttribute('data-id'));
            showQuickView(productId);
        });
    });
    
    container.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.getAttribute('data-id'));
            toggleWishlist(productId);
        });
    });
    
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    // Add click event to product cards for product details
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.product-actions') && !e.target.closest('.add-to-cart-btn')) {
                const productId = parseInt(card.getAttribute('data-id'));
                showProductDetails(productId);
            }
        });
    });
}

// Render Rating Stars
function renderRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>';
    }
    
    if (halfStar) {
        stars += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>';
    }
    
    return stars;
}

// Render Pagination
function renderPagination() {
    const totalPages = Math.ceil(state.filteredProducts.length / state.productsPerPage);
    
    if (totalPages <= 1) {
        elements.pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button class="pagination-button ${state.currentPage === 1 ? 'disabled' : ''}" 
                data-page="${state.currentPage - 1}">
            ❮
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (
            i === 1 || 
            i === totalPages || 
            (i >= state.currentPage - 1 && i <= state.currentPage + 1)
        ) {
            paginationHTML += `
                <button class="pagination-button ${i === state.currentPage ? 'active' : ''}" 
                        data-page="${i}">
                    ${i}
                </button>
            `;
        } else if (i === state.currentPage - 2 || i === state.currentPage + 2) {
            paginationHTML += `<span class="pagination-ellipsis">...</span>`;
        }
    }
    
    // Next button
    paginationHTML += `
        <button class="pagination-button ${state.currentPage === totalPages ? 'disabled' : ''}" 
                data-page="${state.currentPage + 1}">
            ❯
        </button>
    `;
    
    elements.pagination.innerHTML = paginationHTML;
    
    // Add event listeners to pagination buttons
    elements.pagination.querySelectorAll('.pagination-button:not(.disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.getAttribute('data-page'));
            if (page && page !== state.currentPage) {
                state.currentPage = page;
                renderProductGrid(elements.shopProductsGrid, getCurrentPageProducts());
                renderPagination();
                
                // Scroll to top of products
                elements.shopProductsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Update Category Filters
function updateCategoryFilters() {
    state.currentFilters.categories = [];
    elements.categoryFilters.forEach(filter => {
        if (filter.checked) {
            state.currentFilters.categories.push(filter.value);
        }
    });
}

// Update Size Filters
function updateSizeFilters() {
    state.currentFilters.sizes = [];
    elements.sizeOptions.forEach(option => {
        if (option.classList.contains('active')) {
            state.currentFilters.sizes.push(option.getAttribute('data-size'));
        }
    });
}

// Update Color Filters
function updateColorFilters() {
    state.currentFilters.colors = [];
    elements.colorOptions.forEach(option => {
        if (option.classList.contains('active')) {
            state.currentFilters.colors.push(option.getAttribute('data-color'));
        }
    });
}

// Apply Category Filter
function applyCategoryFilter(category) {
    // Clear all category filters first
    elements.categoryFilters.forEach(filter => {
        filter.checked = false;
    });
    
    // Check the specified category
    const targetFilter = document.querySelector(`.category-filter[value="${category}"]`);
    if (targetFilter) {
        targetFilter.checked = true;
    }
    
    updateCategoryFilters();
    applyFiltersAndSort();
}

// Clear Filters
function clearFilters() {
    // Reset category filters
    elements.categoryFilters.forEach(filter => {
        filter.checked = false;
    });
    
    // Reset price filters
    elements.priceMin.value = '';
    elements.priceMax.value = '';
    
    // Reset size filters
    elements.sizeOptions.forEach(option => {
        option.classList.remove('active');
    });
    
    // Reset color filters
    elements.colorOptions.forEach(option => {
        option.classList.remove('active');
    });
    
    // Reset sort
    elements.sortSelect.value = 'default';
    
    // Reset state
    state.currentFilters = {
        categories: [],
        priceRange: { min: 0, max: 1000 },
        sizes: [],
        colors: []
    };
    state.currentSort = 'default';
    state.searchQuery = '';
    elements.searchInput.value = '';
    
    applyFiltersAndSort();
    elements.filtersSidebar.classList.remove('active');
}

// Show Quick View
function showQuickView(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    elements.quickViewContent.innerHTML = `
        <div class="product-gallery">
            <div class="product-main-image">
                <img src="${product.images[0]}" alt="${product.title}" id="quickViewMainImage">
            </div>
            <div class="product-thumbnails">
                ${product.images.map((image, index) => `
                    <div class="product-thumbnail ${index === 0 ? 'active' : ''}" data-image="${image}">
                        <img src="${image}" alt="${product.title}">
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="product-info">
            <h1>${product.title}</h1>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-rating">
                ${renderRatingStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <p class="product-description">${product.description}</p>
            
            <div class="product-options">
                <div class="option-group">
                    <h3>Size</h3>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-option" data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                </div>
                
                <div class="option-group">
                    <h3>Color</h3>
                    <div class="color-options">
                        ${product.colors.map(color => `
                            <button class="color-option" data-color="${color}" style="background-color: ${getColorValue(color)}"></button>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="quantity-selector">
                <h3>Quantity</h3>
                <div class="quantity-controls">
                    <button class="quantity-button" id="quickViewDecrease">-</button>
                    <input type="number" class="quantity-input" id="quickViewQuantity" value="1" min="1">
                    <button class="quantity-button" id="quickViewIncrease">+</button>
                </div>
            </div>
            
            <div class="product-actions">
                <button class="btn btn-primary" id="quickViewAddToCart" data-id="${product.id}">Add to Cart</button>
                <button class="btn btn-outline" id="quickViewWishlist" data-id="${product.id}">
                    ${state.wishlist.some(item => item.id === product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
            </div>
            
            <button class="btn btn-text view-details-btn" data-id="${product.id}">View Full Details</button>
        </div>
    `;
    
    // Add event listeners for quick view
    // Thumbnail clicks
    elements.quickViewContent.querySelectorAll('.product-thumbnail').forEach(thumb => {
        thumb.addEventListener('click', () => {
            elements.quickViewContent.querySelectorAll('.product-thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            document.getElementById('quickViewMainImage').src = thumb.getAttribute('data-image');
        });
    });
    
    // Quantity controls
    document.getElementById('quickViewDecrease').addEventListener('click', () => {
        const input = document.getElementById('quickViewQuantity');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });
    
    document.getElementById('quickViewIncrease').addEventListener('click', () => {
        const input = document.getElementById('quickViewQuantity');
        input.value = parseInt(input.value) + 1;
    });
    
    // Add to cart
    document.getElementById('quickViewAddToCart').addEventListener('click', () => {
        const quantity = parseInt(document.getElementById('quickViewQuantity').value);
        addToCart(product.id, quantity);
        elements.quickViewModal.classList.remove('active');
    });
    
    // Wishlist toggle
    document.getElementById('quickViewWishlist').addEventListener('click', () => {
        toggleWishlist(product.id);
        elements.quickViewModal.classList.remove('active');
    });
    
    // View details
    document.querySelector('.view-details-btn').addEventListener('click', () => {
        showProductDetails(product.id);
        elements.quickViewModal.classList.remove('active');
    });
    
    // Show modal
    elements.quickViewModal.classList.add('active');
}

// Get Color Value for Display
function getColorValue(color) {
    const colorMap = {
        'black': '#000000',
        'white': '#ffffff',
        'gray': '#808080',
        'navy': '#000080',
        'green': '#008000',
        'blue': '#0000ff',
        'khaki': '#f0e68c',
        'brown': '#a52a2a'
    };
    
    return colorMap[color] || '#cccccc';
}

// Show Product Details
function showProductDetails(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    // Update breadcrumb
    elements.productBreadcrumb.textContent = product.title;
    
    elements.productDetailsContent.innerHTML = `
        <div class="product-gallery">
            <div class="product-main-image">
                <img src="${product.images[0]}" alt="${product.title}" id="productDetailsMainImage">
            </div>
            <div class="product-thumbnails">
                ${product.images.map((image, index) => `
                    <div class="product-thumbnail ${index === 0 ? 'active' : ''}" data-image="${image}">
                        <img src="${image}" alt="${product.title}">
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="product-info">
            <h1>${product.title}</h1>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-rating">
                ${renderRatingStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <p class="product-description">${product.description}</p>
            
            <div class="product-options">
                <div class="option-group">
                    <h3>Size</h3>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-option" data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                    <a class="size-chart-link" id="sizeChartLink">Size Guide</a>
                </div>
                
                <div class="option-group">
                    <h3>Color</h3>
                    <div class="color-options">
                        ${product.colors.map(color => `
                            <button class="color-option" data-color="${color}" style="background-color: ${getColorValue(color)}"></button>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="quantity-selector">
                <h3>Quantity</h3>
                <div class="quantity-controls">
                    <button class="quantity-button" id="productDetailsDecrease">-</button>
                    <input type="number" class="quantity-input" id="productDetailsQuantity" value="1" min="1">
                    <button class="quantity-button" id="productDetailsIncrease">+</button>
                </div>
            </div>
            
            <div class="product-actions">
                <button class="btn btn-primary" id="productDetailsAddToCart" data-id="${product.id}">Add to Cart</button>
                <button class="btn btn-outline" id="productDetailsWishlist" data-id="${product.id}">
                    ${state.wishlist.some(item => item.id === product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
            </div>
            
            <div class="product-details-tabs">
                <div class="tabs">
                    <div class="tab active" data-tab="details">Product Details</div>
                    <div class="tab" data-tab="materials">Materials & Care</div>
                    <div class="tab" data-tab="reviews">Reviews</div>
                </div>
                
                <div class="tab-content active" id="detailsTab">
                    <p>Our ${product.title} is crafted with attention to detail and designed for everyday wear. The minimalist aesthetic ensures it remains a timeless addition to your wardrobe.</p>
                    <ul>
                        <li>Premium materials for lasting quality</li>
                        <li>Designed for comfort and versatility</li>
                        <li>Ethically produced in certified facilities</li>
                        <li>Available in multiple sizes and colors</li>
                    </ul>
                </div>
                
                <div class="tab-content" id="materialsTab">
                    <p><strong>Materials:</strong> ${getMaterialDescription(product)}</p>
                    <p><strong>Care Instructions:</strong></p>
                    <ul>
                        <li>Machine wash cold with similar colors</li>
                        <li>Tumble dry low or hang to dry</li>
                        <li>Iron on low heat if needed</li>
                        <li>Do not bleach</li>
                    </ul>
                </div>
                
                <div class="tab-content" id="reviewsTab">
                    <div class="reviews-list">
                        <div class="review-item">
                            <div class="review-header">
                                <span class="review-author">Sarah M.</span>
                                <span class="review-date">March 15, 2023</span>
                            </div>
                            <div class="product-rating">
                                ${renderRatingStars(5)}
                            </div>
                            <p>Absolutely love this ${product.title}! The quality is exceptional and it fits perfectly. Will definitely be purchasing more items from VOID.</p>
                        </div>
                        <div class="review-item">
                            <div class="review-header">
                                <span class="review-author">James T.</span>
                                <span class="review-date">February 28, 2023</span>
                            </div>
                            <div class="product-rating">
                                ${renderRatingStars(4)}
                            </div>
                            <p>Great product overall. The material feels premium and the design is exactly what I was looking for. The sizing was slightly different than expected but still works well.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners for product details
    // Thumbnail clicks
    elements.productDetailsContent.querySelectorAll('.product-thumbnail').forEach(thumb => {
        thumb.addEventListener('click', () => {
            elements.productDetailsContent.querySelectorAll('.product-thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            document.getElementById('productDetailsMainImage').src = thumb.getAttribute('data-image');
        });
    });
    
    // Quantity controls
    document.getElementById('productDetailsDecrease').addEventListener('click', () => {
        const input = document.getElementById('productDetailsQuantity');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });
    
    document.getElementById('productDetailsIncrease').addEventListener('click', () => {
        const input = document.getElementById('productDetailsQuantity');
        input.value = parseInt(input.value) + 1;
    });
    
    // Add to cart
    document.getElementById('productDetailsAddToCart').addEventListener('click', () => {
        const quantity = parseInt(document.getElementById('productDetailsQuantity').value);
        addToCart(product.id, quantity);
    });
    
    // Wishlist toggle
    document.getElementById('productDetailsWishlist').addEventListener('click', () => {
        toggleWishlist(product.id);
        // Update button text
        const isInWishlist = state.wishlist.some(item => item.id === product.id);
        document.getElementById('productDetailsWishlist').textContent = 
            isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist';
    });
    
    // Size chart
    document.getElementById('sizeChartLink').addEventListener('click', () => {
        elements.sizeChartModal.classList.add('active');
    });
    
    // Tab clicks
    elements.productDetailsContent.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            // Update active tab
            elements.productDetailsContent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active content
            elements.productDetailsContent.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabName}Tab`).classList.add('active');
        });
    });
    
    // Show product details section
    showSection('product-details');
}

// Get Material Description
function getMaterialDescription(product) {
    if (product.tags.includes('cotton')) {
        return "100% organic cotton, grown without synthetic pesticides or fertilizers.";
    } else if (product.tags.includes('wool')) {
        return "Premium wool blend, sourced from ethical farms that practice responsible animal husbandry.";
    } else if (product.tags.includes('silk')) {
        return "100% mulberry silk, known for its luxurious feel and natural temperature regulation.";
    } else if (product.tags.includes('linen')) {
        return "100% European flax linen, celebrated for its breathability and durability.";
    } else if (product.tags.includes('cashmere')) {
        return "100% Mongolian cashmere, hand-combed for exceptional softness and warmth.";
    } else if (product.tags.includes('leather')) {
        return "Full-grain leather, vegetable-tanned using traditional methods for a beautiful patina over time.";
    } else {
        return "High-quality materials selected for durability, comfort, and sustainability.";
    }
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = state.wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex >= 0) {
        // Remove from wishlist
        state.wishlist.splice(existingIndex, 1);
    } else {
        // Add to wishlist
        state.wishlist.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images[0]
        });
    }
    
    saveState();
    updateHeaderCounts();
    
    // If we're on the wishlist page, update the content
    if (state.currentSection === 'wishlist') {
        renderWishlistContent();
    }
}

// Render Wishlist Content
function renderWishlistContent() {
    if (state.wishlist.length === 0) {
        elements.wishlistContent.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39465C21.7563 5.72719 21.351 5.12076 20.84 4.61Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h2>Your wishlist is empty</h2>
                <p>Add items you love to your wishlist for easy access</p>
                <button class="btn btn-primary" data-section="shop">Start Shopping</button>
            </div>
        `;
        
        // Add event listener to start shopping button
        const startShoppingBtn = elements.wishlistContent.querySelector('.btn');
        if (startShoppingBtn) {
            startShoppingBtn.addEventListener('click', () => {
                showSection('shop');
            });
        }
        
        return;
    }
    
    elements.wishlistContent.innerHTML = state.wishlist.map(item => `
        <div class="wishlist-item" data-id="${item.id}">
            <div class="item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="item-details">
                <h3>${item.title}</h3>
                <div class="item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary add-to-cart-from-wishlist" data-id="${item.id}">Add to Cart</button>
                <button class="btn btn-outline remove-from-wishlist" data-id="${item.id}">Remove</button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners
    elements.wishlistContent.querySelectorAll('.add-to-cart-from-wishlist').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    elements.wishlistContent.querySelectorAll('.remove-from-wishlist').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            toggleWishlist(productId);
        });
    });
}

// Add to Cart
function addToCart(productId, quantity = 1) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        // Update quantity
        existingItem.quantity += quantity;
    } else {
        // Add new item
        state.cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images[0],
            quantity: quantity
        });
    }
    
    saveState();
    updateHeaderCounts();
    
    // Show success message
    showSuccess('Added to Cart', `${product.title} has been added to your cart.`, 'Continue Shopping');
    
    // If we're on the cart page, update the content
    if (state.currentSection === 'cart') {
        renderCartContent();
    }
}

// Render Cart Content
function renderCartContent() {
    if (state.cart.length === 0) {
        elements.cartContent.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.1 15.9 4.5 17 5.4 17H17M17 17C16.4696 17 15.9609 17.2107 15.5858 17.5858C15.2107 17.9609 15 18.4696 15 19C15 19.5304 15.2107 20.0391 15.5858 20.4142C15.9609 20.7893 16.4696 21 17 21C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19C19 18.4696 18.7893 17.9609 18.4142 17.5858C18.0391 17.2107 17.5304 17 17 17ZM9 19C9 19.5304 8.78929 20.0391 8.41421 20.4142C8.03914 20.7893 7.53043 21 7 21C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19C5 18.4696 5.21071 17.9609 5.58579 17.5858C5.96086 17.2107 6.46957 17 7 17C7.53043 17 8.03914 17.2107 8.41421 17.5858C8.78929 17.9609 9 18.4696 9 19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h2>Your cart is empty</h2>
                <p>Add some products to your cart to continue shopping</p>
                <button class="btn btn-primary" data-section="shop">Start Shopping</button>
            </div>
        `;
        
        // Add event listener to start shopping button
        const startShoppingBtn = elements.cartContent.querySelector('.btn');
        if (startShoppingBtn) {
            startShoppingBtn.addEventListener('click', () => {
                showSection('shop');
            });
        }
        
        return;
    }
    
    // Calculate totals
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;
    
    elements.cartContent.innerHTML = `
        <div class="cart-items">
            ${state.cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="item-image">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="item-details">
                        <h3>${item.title}</h3>
                        <div class="item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-button cart-decrease" data-id="${item.id}">-</button>
                            <input type="number" class="quantity-input cart-quantity" data-id="${item.id}" value="${item.quantity}" min="1">
                            <button class="quantity-button cart-increase" data-id="${item.id}">+</button>
                        </div>
                        <button class="btn btn-outline cart-remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="cart-totals">
            <h2>Order Summary</h2>
            <div class="cart-total-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="cart-total-row">
                <span>Shipping</span>
                <span>$${shipping.toFixed(2)}</span>
            </div>
            <div class="cart-total-row">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            
            <div class="cart-actions">
                <button class="btn btn-primary" data-section="checkout">Proceed to Checkout</button>
                <button class="btn btn-outline" data-section="shop">Continue Shopping</button>
            </div>
        </div>
    `;
    
    // Add event listeners
    // Quantity controls
    elements.cartContent.querySelectorAll('.cart-decrease').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            updateCartQuantity(productId, -1);
        });
    });
    
    elements.cartContent.querySelectorAll('.cart-increase').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            updateCartQuantity(productId, 1);
        });
    });
    
    elements.cartContent.querySelectorAll('.cart-quantity').forEach(input => {
        input.addEventListener('change', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const quantity = parseInt(e.target.value);
            
            if (quantity < 1) {
                e.target.value = 1;
                updateCartQuantity(productId, 0, 1);
            } else {
                updateCartQuantity(productId, 0, quantity);
            }
        });
    });
    
    // Remove buttons
    elements.cartContent.querySelectorAll('.cart-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
    
    // Action buttons
    elements.cartContent.querySelectorAll('.cart-actions .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.getAttribute('data-section');
            showSection(section);
        });
    });
}

// Update Cart Quantity
function updateCartQuantity(productId, change, setQuantity = null) {
    const item = state.cart.find(item => item.id === productId);
    if (!item) return;
    
    if (setQuantity !== null) {
        item.quantity = setQuantity;
    } else {
        item.quantity += change;
        
        if (item.quantity < 1) {
            item.quantity = 1;
        }
    }
    
    saveState();
    updateHeaderCounts();
    renderCartContent();
}

// Remove From Cart
function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveState();
    updateHeaderCounts();
    renderCartContent();
}

// Render Checkout Content
function renderCheckoutContent() {
    // Calculate totals
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;
    
    // Update checkout summary
    elements.checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    elements.checkoutTotal.textContent = `$${total.toFixed(2)}`;
    
    // Render checkout items
    elements.checkoutItems.innerHTML = state.cart.map(item => `
        <div class="order-item">
            <div class="order-item-info">
                <div class="order-item-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="order-item-details">
                    <h4>${item.title}</h4>
                    <div>Qty: ${item.quantity}</div>
                </div>
            </div>
            <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
}

// Handle Checkout Submit
function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    // Show loading
    elements.loadingOverlay.classList.add('active');
    
    // Simulate processing
    setTimeout(() => {
        elements.loadingOverlay.classList.remove('active');
        
        // Show success
        showSuccess(
            'Order Placed Successfully!', 
            'Thank you for your order. You will receive a confirmation email shortly.', 
            'Continue Shopping'
        );
        
        // Clear cart
        state.cart = [];
        saveState();
        updateHeaderCounts();
        
        // Reset form
        e.target.reset();
        
        // Redirect to home after a delay
        setTimeout(() => {
            showSection('home');
        }, 3000);
    }, 2000);
}

// Handle Newsletter Submit
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Save to localStorage
    localStorage.setItem('voidNewsletter', email);
    
    // Show success
    showSuccess(
        'Subscribed Successfully!', 
        'Thank you for subscribing to our newsletter. Look out for exclusive offers and new collection previews.', 
        'Continue Shopping'
    );
    
    // Reset form
    e.target.reset();
}

// Handle Contact Submit
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Show loading
    elements.loadingOverlay.classList.add('active');
    
    // Simulate sending
    setTimeout(() => {
        elements.loadingOverlay.classList.remove('active');
        
        // Show success
        showSuccess(
            'Message Sent!', 
            'Thank you for your message. We will get back to you as soon as possible.', 
            'Continue Browsing'
        );
        
        // Reset form
        e.target.reset();
    }, 1500);
}

// Show Success Modal
function showSuccess(title, message, buttonText) {
    elements.successTitle.textContent = title;
    elements.successMessage.textContent = message;
    elements.successButton.textContent = buttonText;
    elements.successModal.classList.add('active');
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);