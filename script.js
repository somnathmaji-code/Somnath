// Data Structure Key
const STORAGE_KEY = 'coffeeShopData';

// Default Data (Seed)
const defaultData = {
    shopInfo: {
        name: "Luxe Brew",
        tagline: "Experience the Perfection",
        description: "Founded in 2010, Luxe Brew is dedicated to sourcing the finest beans from around the world. We believe coffee is not just a drink, but a ritual."
    },
    menu: [
        {
            id: 1700000000001,
            name: "Gold Leaf Espresso",
            description: "Single origin espresso topped with edible 24k gold leaf.",
            price: 8.50,
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 1700000000002,
            name: "Velvet Cappuccino",
            description: "Rich espresso with micro-foam milk and dusted cocoa.",
            price: 6.00,
            image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 1700000000003,
            name: "Cold Brew Tonic",
            description: "Steeped for 18 hours, served over ice with premium tonic water.",
            price: 7.50,
            image: "https://images.unsplash.com/photo-1517701604599-bb29b5c5090c?auto=format&fit=crop&w=400&q=80"
        }
    ]
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
});

function loadContent() {
    let data = JSON.parse(localStorage.getItem(STORAGE_KEY));

    // Seed data if empty
    if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
        data = defaultData;
    }

    // Render Text Content
    document.getElementById('nav-logo').textContent = data.shopInfo.name;
    document.getElementById('hero-title').textContent = data.shopInfo.name;
    document.getElementById('hero-tagline').textContent = data.shopInfo.tagline;
    document.getElementById('about-text').textContent = data.shopInfo.description;
    document.title = data.shopInfo.name;

    // Render Menu
    const menuContainer = document.getElementById('menu-container');
    menuContainer.innerHTML = '';

    data.menu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-img">
            <div class="menu-header">
                <h3>${item.name}</h3>
                <span class="price">$${parseFloat(item.price).toFixed(2)}</span>
            </div>
            <p class="description">${item.description}</p>
        `;
        menuContainer.appendChild(card);
    });
}