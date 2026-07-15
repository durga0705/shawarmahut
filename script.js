/* ============================================
   SHAWARMA HUT — Premium Restaurant Website
   JavaScript — Interactions, Cart & Analytics
   ============================================ */

// ===== FIREBASE (shared instance — see firebase.js) =====
import { db, collection, addDoc } from "./firebase.js";

// Predefined catalog of items for combo additions and fast lookups
const CATALOG = {
  // Shawarma Rolls
  'sh-roll-reg': { name: 'Regular Shawarma Roll', price: 90, category: 'Shawarma Roll' },
  'sh-roll-tan': { name: 'Tandoori Shawarma Roll', price: 100, category: 'Shawarma Roll' },
  'sh-roll-peri': { name: 'Peri Peri Shawarma Roll', price: 100, category: 'Shawarma Roll' },
  'sh-roll-sch': { name: 'Schezwan Shawarma Roll', price: 100, category: 'Shawarma Roll' },
  'sh-roll-mex': { name: 'Mexican Shawarma Roll', price: 100, category: 'Shawarma Roll' },
  'sh-roll-spl': { name: 'Special Shawarma Roll', price: 120, category: 'Shawarma Roll' },
  // Full Meat Rolls
  'fm-roll-reg': { name: 'Regular Full Meat Roll', price: 130, category: 'Full Meat Roll' },
  'fm-roll-tan': { name: 'Tandoori Full Meat Roll', price: 140, category: 'Full Meat Roll' },
  'fm-roll-peri': { name: 'Peri Peri Full Meat Roll', price: 140, category: 'Full Meat Roll' },
  'fm-roll-sch': { name: 'Schezwan Full Meat Roll', price: 140, category: 'Full Meat Roll' },
  'fm-roll-mex': { name: 'Mexican Full Meat Roll', price: 140, category: 'Full Meat Roll' },
  'fm-roll-spl': { name: 'Special Full Meat Roll', price: 160, category: 'Full Meat Roll' },
  // Pot Shawarma
  'pot-reg': { name: 'Regular Pot Shawarma', price: 150, category: 'Pot Shawarma' },
  'pot-tan': { name: 'Tandoori Pot Shawarma', price: 160, category: 'Pot Shawarma' },
  'pot-peri': { name: 'Peri Peri Pot Shawarma', price: 160, category: 'Pot Shawarma' },
  'pot-spl': { name: 'Special Pot Shawarma', price: 180, category: 'Pot Shawarma' },
  // Mug Shawarma
  'mug-reg': { name: 'Regular Mug Shawarma', price: 120, category: 'Mug Shawarma' },
  'mug-tan': { name: 'Tandoori Mug Shawarma', price: 130, category: 'Mug Shawarma' },
  'mug-peri': { name: 'Peri Peri Mug Shawarma', price: 130, category: 'Mug Shawarma' },
  'mug-spl': { name: 'Special Mug Shawarma', price: 150, category: 'Mug Shawarma' },
  // Plate Shawarma
  'plt-reg': { name: 'Regular Plate Shawarma', price: 180, category: 'Plate Shawarma' },
  'plt-tan': { name: 'Tandoori Plate Shawarma', price: 200, category: 'Plate Shawarma' },
  'plt-peri': { name: 'Peri Peri Plate Shawarma', price: 200, category: 'Plate Shawarma' },
  'plt-spl': { name: 'Special Plate Shawarma', price: 230, category: 'Plate Shawarma' },
  // Monster Mug
  'mon-reg': { name: 'Regular Monster Mug', price: 200, category: 'Monster Mug' },
  'mon-tan': { name: 'Tandoori Monster Mug', price: 220, category: 'Monster Mug' },
  'mon-peri': { name: 'Peri Peri Monster Mug', price: 220, category: 'Monster Mug' },
  'mon-spl': { name: 'Special Monster Mug', price: 250, category: 'Monster Mug' },
  // Juice
  'bev-lem-soda': { name: 'Lemon Soda', price: 40, category: 'Fresh Juice' },
  'bev-musk': { name: 'Muskmelon Juice', price: 40, category: 'Fresh Juice' },
  'bev-pine': { name: 'Pineapple Juice', price: 50, category: 'Fresh Juice' },
  'bev-water': { name: 'Watermelon Juice', price: 50, category: 'Fresh Juice' },
  'bev-mosambi': { name: 'Mosambi Juice', price: 50, category: 'Fresh Juice' },
  'bev-grape': { name: 'Grape Juice', price: 50, category: 'Fresh Juice' },
  'bev-papaya': { name: 'Papaya Juice', price: 60, category: 'Fresh Juice' },
  'bev-orange': { name: 'Orange Juice', price: 60, category: 'Fresh Juice' },
  'bev-apple': { name: 'Apple Juice', price: 70, category: 'Fresh Juice' },
  'bev-chikoo': { name: 'Chikoo Juice', price: 60, category: 'Fresh Juice' },
  'bev-mango': { name: 'Mango Juice', price: 60, category: 'Fresh Juice' },
  'bev-pom': { name: 'Pomegranate Juice', price: 80, category: 'Fresh Juice' },
  'bev-avo': { name: 'Avocado Juice', price: 90, category: 'Fresh Juice' },
  'bev-arab-grape': { name: 'Arabian Grape Juice', price: 90, category: 'Fresh Juice' },
  // Limes
  'lime-mint': { name: 'Mint Lime', price: 30, category: 'Flavoured Lime' },
  'lime-green': { name: 'Green Lime', price: 30, category: 'Flavoured Lime' },
  'lime-strawberry': { name: 'Strawberry Lime', price: 30, category: 'Flavoured Lime' },
  'lime-blue': { name: 'Blue Lime', price: 30, category: 'Flavoured Lime' },
  'lime-lychee': { name: 'Lychee Lime', price: 30, category: 'Flavoured Lime' },
  'lime-mango': { name: 'Mango Lime', price: 30, category: 'Flavoured Lime' },
  'lime-blueberry': { name: 'Blueberry Lime', price: 30, category: 'Flavoured Lime' },
  'lime-grape': { name: 'Grape Lime', price: 30, category: 'Flavoured Lime' },
  'lime-elachi': { name: 'Elachi Lime', price: 30, category: 'Flavoured Lime' },
  'lime-orange': { name: 'Orange Lime', price: 30, category: 'Flavoured Lime' },
  'lime-ginger': { name: 'Ginger Lime', price: 30, category: 'Flavoured Lime' },
  'lime-special': { name: 'Special Lime', price: 30, category: 'Flavoured Lime' },
  // Mojito
  'moj-green-apple': { name: 'Green Apple Mojito', price: 70, category: 'Mojito' },
  'moj-strawberry': { name: 'Strawberry Mojito', price: 70, category: 'Mojito' },
  'moj-pineapple': { name: 'Pineapple Mojito', price: 70, category: 'Mojito' },
  'moj-mango': { name: 'Mango Mojito', price: 70, category: 'Mojito' },
  'moj-lychee': { name: 'Lychee Mojito', price: 80, category: 'Mojito' },
  'moj-lime-mint': { name: 'Lime & Mint Mojito', price: 70, category: 'Mojito' },
  'moj-blue-cur': { name: 'Blue Curacao Mojito', price: 80, category: 'Mojito' },
  'moj-blackcurrant': { name: 'Blackcurrant Mojito', price: 80, category: 'Mojito' },
  'moj-blueberry': { name: 'Blueberry Mojito', price: 90, category: 'Mojito' },
  // Lassi
  'las-classic': { name: 'Classic Lassi', price: 40, category: 'Lassi' },
  'las-sweet-salt': { name: 'Sweet & Salt Lassi', price: 40, category: 'Lassi' },
  'las-mint': { name: 'Mint Lassi', price: 50, category: 'Lassi' },
  'las-chilli': { name: 'Chilli Lassi', price: 60, category: 'Lassi' },
  'las-chocolate': { name: 'Chocolate Lassi', price: 70, category: 'Lassi' },
  'las-banana': { name: 'Banana Lassi', price: 70, category: 'Lassi' },
  'las-mango': { name: 'Mango Lassi', price: 70, category: 'Lassi' },
  'las-strawberry': { name: 'Strawberry Lassi', price: 70, category: 'Lassi' },
  'las-butter': { name: 'Butter Lassi', price: 80, category: 'Lassi' },
  // Sharja
  'sha-regular': { name: 'Sharja Shake', price: 60, category: 'Sharja' },
  'sha-spl': { name: 'Special Sharja', price: 80, category: 'Sharja' },
  'sha-vanilla': { name: 'Vanilla Sharja', price: 90, category: 'Sharja' },
  'sha-chocolate': { name: 'Chocolate Sharja', price: 90, category: 'Sharja' },
  // Milkshake
  'mil-oreo': { name: 'Oreo Milkshake', price: 70, category: 'Milkshake' },
  'mil-boost': { name: 'Cold Boost', price: 70, category: 'Milkshake' },
  'mil-horlicks': { name: 'Cold Horlicks', price: 80, category: 'Milkshake' },
  'mil-coffee': { name: 'Cold Coffee', price: 70, category: 'Milkshake' },
  'mil-kitkat': { name: 'Kitkat Milkshake', price: 80, category: 'Milkshake' },
  'mil-dairymilk': { name: 'Dairy Milk Milkshake', price: 80, category: 'Milkshake' },
  // Special Shakes
  'sps-2020': { name: '20/20 Shake', price: 90, category: 'Special Shakes' },
  'sps-oman': { name: 'Oman Shake', price: 90, category: 'Special Shakes' },
  'sps-knight': { name: 'Arabian Knight Shake', price: 90, category: 'Special Shakes' },
  // Dry Fruits
  'dry-dates': { name: 'Dates Shake', price: 90, category: 'Dry Fruits Shake' },
  'dry-fig': { name: 'Fig (Athi) Shake', price: 90, category: 'Dry Fruits Shake' },
  'dry-cashew': { name: 'Cashew Shake', price: 100, category: 'Dry Fruits Shake' },
  'dry-badam': { name: 'Badam Shake', price: 100, category: 'Dry Fruits Shake' },
  'dry-one-two': { name: '1+2 Dry Fruits Shake', price: 120, category: 'Dry Fruits Shake' },
  'dry-one-four-three': { name: '143 Special Shake', price: 120, category: 'Dry Fruits Shake' },
  // Fruits Shake
  'fms-papaya': { name: 'Papaya Milkshake', price: 70, category: 'Fruits Milkshake' },
  'fms-banana': { name: 'Banana Milkshake', price: 70, category: 'Fruits Milkshake' },
  'fms-chikoo': { name: 'Chikoo Milkshake', price: 70, category: 'Fruits Milkshake' },
  'fms-apple': { name: 'Apple Milkshake', price: 90, category: 'Fruits Milkshake' },
  'fms-mango': { name: 'Mango Milkshake', price: 90, category: 'Fruits Milkshake' },
  'fms-choc-ban': { name: 'Choco Banana Milkshake', price: 100, category: 'Fruits Milkshake' },
  'fms-choc-app': { name: 'Choco Apple Milkshake', price: 100, category: 'Fruits Milkshake' },
  'fms-choc-man': { name: 'Choco Mango Milkshake', price: 100, category: 'Fruits Milkshake' },
  'fms-ban-man': { name: 'Banana Mango Milkshake', price: 100, category: 'Fruits Milkshake' },
  'fms-avo': { name: 'Avocado Milkshake', price: 110, category: 'Fruits Milkshake' },
  'fms-man-avo': { name: 'Mango Avocado Milkshake', price: 120, category: 'Fruits Milkshake' },
  // Ice Creams
  'ice-vanilla': { name: 'Vanilla Ice Cream', price: 50, category: 'Ice Creams' },
  'ice-chocolate': { name: 'Chocolate Ice Cream', price: 50, category: 'Ice Creams' },
  'ice-strawberry': { name: 'Strawberry Ice Cream', price: 50, category: 'Ice Creams' },
  'ice-butterscotch': { name: 'Butterscotch Ice Cream', price: 60, category: 'Ice Creams' },
  'ice-blackcurrant': { name: 'Blackcurrant Ice Cream', price: 60, category: 'Ice Creams' },
  'ice-mango': { name: 'Mango Ice Cream', price: 60, category: 'Ice Creams' },
  'ice-pista': { name: 'Pista Ice Cream', price: 50, category: 'Ice Creams' },
  'ice-2in1': { name: '2 in 1 Ice Cream', price: 80, category: 'Ice Creams' },
  'ice-3in1': { name: '3 in 1 Ice Cream', price: 110, category: 'Ice Creams' },
  'ice-4in1': { name: '4 in 1 Ice Cream', price: 140, category: 'Ice Creams' },
  'ice-salad': { name: 'Fruit Salad Ice Cream', price: 90, category: 'Ice Creams' }
};

// Global Cart State
let cart = [];
let itemAddCounts = {}; // Analytics storage for trending items

// Load cart and analytics on startup
if (localStorage.getItem('cart')) {
  try {
    cart = JSON.parse(localStorage.getItem('cart'));
  } catch(e) {
    cart = [];
  }
}
if (localStorage.getItem('itemAddCounts')) {
  try {
    itemAddCounts = JSON.parse(localStorage.getItem('itemAddCounts'));
  } catch(e) {
    itemAddCounts = {};
  }
}

document.addEventListener('DOMContentLoaded', () => {

  // ===== PAGE LOADER =====
  const loader = document.querySelector('.page-loader');
  setTimeout(() => {
    if (loader) loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 800);

  // Initialize UI components
  updateCartUI();
  updateTrendingUI();

  // ===== NAVBAR SCROLL EFFECTS =====
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;

    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 200) {
      if (scrollY > lastScrollY && scrollY - lastScrollY > 5) {
        navbar.classList.add('nav-hidden');
      } else if (lastScrollY - scrollY > 5) {
        navbar.classList.remove('nav-hidden');
      }
    } else {
      navbar.classList.remove('nav-hidden');
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // ===== MOBILE MENU TOGGLE =====
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a, button').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll('.menu-card, .featured-card, .stat-item, .contact-item, .feature-item, .combo-card');
        if (children.length > 0) {
          children.forEach((child, index) => {
            child.style.transitionDelay = `${index * 0.08}s`;
            child.classList.add('active');
          });
        }
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.menu-card, .featured-card, .stat-item, .contact-item, .feature-item, .combo-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${index % 6 * 0.08}s, transform 0.6s ease ${index % 6 * 0.08}s`;
    staggerObserver.observe(el);
  });

  const style = document.createElement('style');
  style.textContent = `
    .menu-card.active, .featured-card.active, .stat-item.active,
    .contact-item.active, .feature-item.active, .combo-card.active {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  // ===== TWO-LEVEL MENU TABS INTERACTION =====
  const mainTabBtns = document.querySelectorAll('.main-tab-btn');
  const subTabGroups = document.querySelectorAll('.menu-tabs');
  const menuCategories = document.querySelectorAll('.menu-category');

  mainTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mainTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetGroup = btn.dataset.group; // 'shawarma' or 'beverages'

      // Hide all sub-tab rows, show target row
      subTabGroups.forEach(grp => {
        const wrapper = grp.closest('.menu-tabs-wrapper');
        if (grp.getAttribute('id') === `${targetGroup}-tabs`) {
          grp.classList.add('active-group');
          if (wrapper) wrapper.style.display = 'flex';
          // Automatically click the first button in the newly activated row
          const firstSubTab = grp.querySelector('.tab-btn');
          if (firstSubTab) firstSubTab.click();
        } else {
          grp.classList.remove('active-group');
          if (wrapper) wrapper.style.display = 'none';
        }
      });
    });
  });

  // ===== TAB ROW SCROLL ARROWS =====
  document.querySelectorAll('.menu-tabs-wrapper').forEach(wrapper => {
    const track = wrapper.querySelector('.menu-tabs');
    const leftBtn = wrapper.querySelector('.tabs-scroll-left');
    const rightBtn = wrapper.querySelector('.tabs-scroll-right');
    if (!track || !leftBtn || !rightBtn) return;

    function updateArrows() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      leftBtn.classList.toggle('is-hidden', track.scrollLeft <= 4);
      rightBtn.classList.toggle('is-hidden', track.scrollLeft >= maxScroll - 4 || maxScroll <= 0);
    }

    leftBtn.addEventListener('click', () => {
      track.scrollBy({ left: -180, behavior: 'smooth' });
    });
    rightBtn.addEventListener('click', () => {
      track.scrollBy({ left: 180, behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows);
    updateArrows();
  });

  // Sub Tab Buttons click handling
  const subTabBtns = document.querySelectorAll('.tab-btn');
  subTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Deactivate tabs in the active row
      const parentRow = btn.parentElement;
      parentRow.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.dataset.category;

      // Show/Hide category grids
      menuCategories.forEach(cat => {
        if (cat.dataset.category === targetCategory) {
          cat.classList.add('active');
        } else {
          cat.classList.remove('active');
        }
      });
    });
  });

  // ===== MENU CARDS CLICK-TO-CART BINDING =====
  document.querySelectorAll('.menu-card').forEach(card => {
    // Only bind click if not clicking directly on sub-buttons to avoid double trigger
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-to-cart-btn')) return;
      const itemId = card.dataset.id;
      if (itemId) {
        addToCart(itemId);
      }
    });

    const addBtn = card.querySelector('.add-to-cart-btn');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent card click bubble
        const itemId = card.dataset.id;
        if (itemId) {
          addToCart(itemId);
        }
      });
    }
  });

  // ===== STATS COUNTER ANIMATION =====
  let statsAnimated = false;
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) statsObserver.observe(statsBar);

  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = counter.dataset.target;
      const isNumber = !isNaN(parseInt(target));

      if (isNumber) {
        const targetNum = parseInt(target);
        const suffix = counter.dataset.suffix || '';
        const prefix = counter.dataset.prefix || '';
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * targetNum);

          counter.textContent = prefix + current + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = prefix + targetNum + suffix;
          }
        }
        requestAnimationFrame(updateCounter);
      }
    });
  }

  // ===== HERO PARALLAX =====
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      if (window.scrollY < window.innerHeight) {
        requestAnimationFrame(() => {
          heroBg.style.transform = `translateY(${window.scrollY * 0.35}px) scale(1.1)`;
        });
      }
    }, { passive: true });
    heroBg.style.transform = 'scale(1.1)';
  }

  // ===== ACTIVE NAV LINK HIGHLIGHTING =====
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === `#${id}`) {
            a.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
});

// ===== CART TOGGLE PANEL =====
function toggleCart(open) {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  if (open) {
    sidebar.classList.add('active');
    overlay.classList.add('active');
  } else {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  }
}

// ===== CART STATE MANAGEMENT =====
function addToCart(id) {
  const itemData = CATALOG[id];
  if (!itemData) return;

  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: id,
      name: itemData.name,
      price: itemData.price,
      qty: 1
    });
  }

  // Analytics increment
  itemAddCounts[id] = (itemAddCounts[id] || 0) + 1;
  localStorage.setItem('itemAddCounts', JSON.stringify(itemAddCounts));

  saveCart();
  updateCartUI();
  updateTrendingUI();

  // Highlight floating cart badge
  const badges = document.querySelectorAll('.cart-count-badge');
  badges.forEach(b => {
    b.style.transform = 'scale(1.3)';
    setTimeout(() => b.style.transform = '', 200);
  });
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartUI();
  }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartSubtotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

// Add Predefined Combo helper
function addComboToCart(id1, id2) {
  addToCart(id1);
  addToCart(id2);
  toggleCart(true); // Open drawer immediately to show combo items added
}

// Toggle Delivery Address visibility
function toggleOrderType() {
  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  const addressGroup = document.getElementById('addressFormGroup');
  const addressInput = document.getElementById('custAddress');
  const deliveryCostRow = document.getElementById('deliveryCostRow');

  if (orderType === 'delivery') {
    addressGroup.style.display = 'flex';
    addressInput.setAttribute('required', 'true');
    deliveryCostRow.style.display = 'flex';
  } else {
    addressGroup.style.display = 'none';
    addressInput.removeAttribute('required');
    deliveryCostRow.style.display = 'none';
  }
  updateCartUI();
}

// ===== UPDATE CART DOM =====
function updateCartUI() {
  const listContainer = document.getElementById('cartItemsList');
  const badgeCounts = document.querySelectorAll('.cart-count');
  const footerPanel = document.getElementById('cartFooter');
  const checkoutFormPanel = document.getElementById('checkoutFormPanel');
  const subtotalText = document.getElementById('cartSubtotal');
  const totalText = document.getElementById('cartTotal');
  const deliveryAlert = document.getElementById('deliveryAlert');
  const checkoutBtn = document.querySelector('.checkout-btn');

  // Count items
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  badgeCounts.forEach(el => el.textContent = totalItems);

  if (cart.length === 0) {
    // Show empty cart view
    listContainer.innerHTML = `
      <div class="empty-cart-message">
        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="var(--gold)" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <p>Your cart is empty.</p>
        <a href="#menu" class="btn-primary" onclick="toggleCart(false)">Explore Menu</a>
      </div>
    `;
    footerPanel.style.display = 'none';
    checkoutFormPanel.style.display = 'none';
    return;
  }

  // Render Items
  footerPanel.style.display = 'flex';
  checkoutFormPanel.style.display = 'flex';
  listContainer.innerHTML = '';

  cart.forEach(item => {
    const itemRow = document.createElement('div');
    itemRow.className = 'cart-item';
    itemRow.innerHTML = `
      <div class="cart-item-details">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">₹${item.price}</span>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart('${item.id}')" aria-label="Remove item">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
        </svg>
      </button>
    `;
    listContainer.appendChild(itemRow);
  });

  // Calculate pricing
  const subtotal = getCartSubtotal();
  subtotalText.textContent = `₹${subtotal}`;
  totalText.textContent = `₹${subtotal}`;

  // Delivery Logic
  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  if (orderType === 'delivery') {
    if (subtotal < 800) {
      deliveryAlert.className = 'delivery-logic-alert warning';
      deliveryAlert.textContent = `Delivery not available (Minimum ₹800 required)`;
      checkoutBtn.disabled = true;
    } else {
      deliveryAlert.className = 'delivery-logic-alert success';
      deliveryAlert.textContent = `Eligible for Delivery ✅`;
      checkoutBtn.disabled = false;
    }
  } else {
    // Pickup has no restrictions
    deliveryAlert.className = 'delivery-logic-alert success';
    deliveryAlert.textContent = `Eligible for Pickup`;
    checkoutBtn.disabled = false;
  }
}

// ===== DYNAMIC TRENDING ANALYTICS RENDER =====
function updateTrendingUI() {
  const container = document.getElementById('trending-items-container');
  if (!container) return;

  // Convert analytics map to sorted array
  const sorted = Object.entries(itemAddCounts)
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count);

  // If no items have been added, display defaults (Regular Roll, Plate Shawarma, Oreo Milkshake)
  const topThree = sorted.slice(0, 3);
  const defaultTrendingIds = ['sh-roll-reg', 'plt-spl', 'mil-oreo'];

  const renderIds = topThree.length >= 2 ? topThree.map(x => x.id) : defaultTrendingIds;

  container.innerHTML = '';
  renderIds.forEach(id => {
    const item = CATALOG[id];
    if (item) {
      const card = document.createElement('div');
      card.className = 'menu-card trending-card';
      card.dataset.id = id;
      card.innerHTML = `
        <div class="card-header">
          <div class="card-info">
            <span class="trending-badge-fire">🔥 Trending Item</span>
            <span class="card-name">${item.name}</span>
            <span class="card-category">${item.category}</span>
          </div>
        </div>
        <div class="card-action">
          <span class="card-price">₹${item.price}</span>
          <button class="add-to-cart-btn" onclick="addToCart('${id}'); event.stopPropagation();" aria-label="Add to cart">+</button>
        </div>
      `;
      // Allow card click addition
      card.addEventListener('click', () => addToCart(id));
      container.appendChild(card);
    }
  });
}

// ===== SUBMIT CHECKOUT / WHATSAPP INTEGRATION =====
async function submitOrder() {
  const nameInput = document.getElementById('custName');
  const phoneInput = document.getElementById('custPhone');
  const addressInput = document.getElementById('custAddress');
  const notesInput = document.getElementById('orderNotes');

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const notes = notesInput.value.trim();
  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  const address = (orderType === 'delivery') ? addressInput.value.trim() : '';

  // Form Validation
  if (!name) {
    alert('Please enter your name.');
    nameInput.focus();
    return;
  }
  if (!phone) {
    alert('Please enter your phone number.');
    phoneInput.focus();
    return;
  }
  if (orderType === 'delivery' && !address) {
    alert('Please enter delivery address.');
    addressInput.focus();
    return;
  }

  // Prepare whatsapp text
  let message = `*NEW ORDER FROM SHAWARMA HUT*\n`;
  message += `----------------------------\n`;
  message += `👤 *Name:* ${name}\n`;
  message += `📞 *Phone:* ${phone}\n`;
  message += `📦 *Type:* ${orderType.toUpperCase()}\n`;
  
  if (orderType === 'delivery') {
    message += `📍 *Address:* ${address}\n`;
  }
  
  message += `----------------------------\n`;
  message += `🛒 *Items Ordered:*\n`;

  cart.forEach(item => {
    message += `• ${item.name} x ${item.qty} (₹${item.price * item.qty})\n`;
  });

  message += `----------------------------\n`;
  message += `💰 *Total Amount:* ₹${getCartSubtotal()}\n`;

  if (notes) {
    message += `✍️ *Instructions:* ${notes}\n`;
  }

  // Save order to Firestore so it shows up in the admin dashboard from any device
  const newOrder = {
    displayId: 'SH-' + Date.now().toString().slice(-6),
    name: name,
    phone: phone,
    orderType: orderType,
    address: address,
    notes: notes,
    items: cart,
    total: getCartSubtotal(),
    time: new Date().toLocaleString(),
    createdAt: Date.now(),
    status: 'active'
  };

  try {
    await addDoc(collection(db, "orders"), newOrder);
  } catch (err) {
    console.error("Failed to save order:", err);
    alert("Sorry, we couldn't save your order right now. Please try again or call us directly.");
    return; // don't clear the cart or open WhatsApp if the save failed
  }

  // Clear cart upon submit
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart(false);

  // Encode message for WhatsApp Link
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/917448324727?text=${encodedMsg}`;

  // Redirect to WhatsApp
  window.open(waUrl, '_blank');
}

// ===== EXPOSE FUNCTIONS CALLED FROM INLINE onclick/onchange HTML ATTRIBUTES =====
// (Required because this file loads as an ES module — top-level functions here
// are module-scoped, not global, so inline HTML handlers can't see them otherwise.)
window.toggleCart = toggleCart;
window.addToCart = addToCart;
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;
window.addComboToCart = addComboToCart;
window.toggleOrderType = toggleOrderType;
window.submitOrder = submitOrder;