// Digital Empire Pro - Application Logic & GSAP Animations

const products = [
    {
        id: 1,
        title: "Nexus Sovereign SaaS Boilerplate",
        category: "saas",
        price: 199.00,
        badge: "BESTSELLER",
        desc: "Production-grade Next.js 14 architecture with Prisma ORM, Stripe billing, Redis rate-limiting, and Tailwind CSS.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Autonomous Multi-Agent AI Suite",
        category: "ai",
        price: 349.00,
        badge: "HIGH ROI",
        desc: "Self-correcting LangChain execution loops for automated lead generation, customer support, and cold outreach.",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Quantum Crypto Arbitrage Engine",
        category: "crypto",
        price: 499.00,
        badge: "ADVANCED",
        desc: "High-frequency asynchronous bot scanning decentralized exchanges for triangular arbitrage opportunities with sub-ms execution.",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "UI/UX Pro Max Design System & Tokens",
        category: "saas",
        price: 149.00,
        badge: "POPULAR",
        desc: "80+ curated styles, 194 color palettes, exact font pairings, and GSAP motion presets for elite web applications.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Neural Voice Synthesis Pipeline",
        category: "ai",
        price: 279.00,
        badge: "NEW",
        desc: "Local Whisper & ElevenLabs wrapper for real-time multilingual voice cloning and conversational AI phone agents.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "DeFi Yield Optimizer & Vault",
        category: "crypto",
        price: 399.00,
        badge: "SECURE",
        desc: "Smart contract suite automating liquidity provisioning, compound interest harvesting, and impermanent loss protection.",
        image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80"
    }
];

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    // Set Copyright Year
    document.getElementById('copyright-year').innerText = new Date().getFullYear();

    // Render Products
    renderProducts(products);

    // Initialize GSAP Animations
    initAnimations();
});

function renderProductCard(p) {
    return `
        <div class="product-card p-6 sm:p-8 rounded-3xl bg-empire-800/40 border border-white/10 backdrop-blur-xl hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between group" data-category="${p.category}">
            <div>
                <div class="relative h-48 rounded-2xl overflow-hidden mb-6 bg-empire-900">
                    <div class="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500 opacity-60" style="background-image: url('${p.image}')"></div>
                    <div class="absolute inset-0 bg-gradient-to-t from-empire-950 via-transparent to-transparent"></div>
                    <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-empire-950/80 backdrop-blur-md border border-white/10 text-cyan-400 font-mono text-xs font-semibold">${p.badge}</span>
                </div>
                <h3 class="font-display font-bold text-xl text-white mb-2 group-hover:text-cyan-400 transition-colors">${p.title}</h3>
                <p class="text-slate-400 text-sm leading-relaxed mb-6">${p.desc}</p>
            </div>
            <div class="flex items-center justify-between pt-6 border-t border-white/10">
                <span class="font-display font-black text-2xl text-cyan-400">$${p.price.toFixed(2)}</span>
                <button onclick="addToCart(${p.id})" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-empire-950 font-display font-bold text-sm hover:brightness-110 shadow-lg shadow-cyan-500/20 transition-all">
                    Deploy Asset
                </button>
            </div>
        </div>
    `;
}

function renderProducts(list) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = list.map(renderProductCard).join('');
}

function filterProducts(category) {
    // Update active button state
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-cyan-400', 'text-empire-950');
        btn.classList.add('bg-white/5', 'text-slate-300');
    });
    event.target.classList.remove('bg-white/5', 'text-slate-300');
    event.target.classList.add('bg-cyan-400', 'text-empire-950');

    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    toggleCart(true);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    document.getElementById('cart-badge').innerText = totalCount;
    document.getElementById('cart-count').innerText = totalCount;
    document.getElementById('cart-total').innerText = `$${totalPrice.toFixed(2)}`;
    document.getElementById('modal-item-count').innerText = `${totalCount} items`;
    document.getElementById('modal-total-amount').innerText = `$${totalPrice.toFixed(2)}`;

    const container = document.getElementById('cart-items');
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-16 text-slate-500">
                <svg class="w-12 h-12 mx-auto mb-4 opacity-40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
                <p class="font-display font-medium">Your deployment queue is empty.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="flex items-center justify-between p-4 rounded-2xl bg-empire-950 border border-white/10">
            <div class="flex items-center gap-3">
                <img src="${item.image}" alt="${item.title}" class="w-12 h-12 rounded-xl object-cover">
                <div>
                    <h4 class="font-display font-semibold text-white text-sm">${item.title}</h4>
                    <div class="text-xs text-slate-400 font-mono">$${item.price.toFixed(2)} × ${item.qty}</div>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-slate-500 hover:text-red-400 transition-colors p-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
            </button>
        </div>
    `).join('');
}

function toggleCart(forceOpen = false) {
    const drawer = document.getElementById('cart-drawer');
    const panel = document.getElementById('cart-panel');
    const backdrop = document.getElementById('cart-backdrop');

    const isOpen = !panel.classList.contains('translate-x-full');

    if (forceOpen || !isOpen) {
        drawer.classList.remove('pointer-events-none');
        panel.classList.remove('translate-x-full');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
    } else {
        panel.classList.add('translate-x-full');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            drawer.classList.add('pointer-events-none');
        }, 300);
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const isOpen = !menu.classList.contains('translate-x-full');
    if (isOpen) {
        menu.classList.add('translate-x-full');
    } else {
        menu.classList.remove('translate-x-full');
    }
}

function openCheckoutModal() {
    if (cart.length === 0) return;
    toggleCart();
    const modal = document.getElementById('checkout-modal');
    const content = document.getElementById('checkout-modal-content');
    modal.classList.remove('opacity-0', 'pointer-events-none');
    content.classList.remove('scale-95');
    content.classList.add('scale-100');
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    const content = document.getElementById('checkout-modal-content');
    modal.classList.add('opacity-0', 'pointer-events-none');
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
}

function handlePaymentRedirect(gateway) {
    console.log(`Redirecting to ${gateway} payment gateway using .env payment links...`);
}

function handleSubscribe(e) {
    e.preventDefault();
    const successMsg = document.getElementById('sub-success');
    successMsg.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => {
        successMsg.classList.add('hidden');
    }, 5000);
}

function initAnimations() {
    if (typeof gsap === 'undefined') return;

    gsap.from('.hero-title', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.hero-btns', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out'
    });
}