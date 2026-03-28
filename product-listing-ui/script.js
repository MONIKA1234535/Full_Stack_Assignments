const products = [
    { id: 1, name: "Wireless Headphones", category: "electronics", price: "$99", img: "https://via.placeholder.com/200" },
    { id: 2, name: "Smart Watch", category: "electronics", price: "$150", img: "https://via.placeholder.com/200" },
    { id: 3, name: "Cotton T-Shirt", category: "fashion", price: "$25", img: "https://via.placeholder.com/200" },
    { id: 4, name: "Leather Wallet", category: "accessories", price: "$40", img: "https://via.placeholder.com/200" },
    { id: 5, name: "Running Shoes", category: "fashion", price: "$80", img: "https://via.placeholder.com/200" }
];

const grid = document.getElementById('product-grid');
const buttons = document.querySelectorAll('.filter-btn');

function displayProducts(filteredList) {
    grid.innerHTML = filteredList.map(item => `
        <div class="product-card">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
        </div>
    `).join('');
}

// Filter Logic
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Toggle Active Class
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');
        if (category === 'all') {
            displayProducts(products);
        } else {
            const filtered = products.filter(p => p.category === category);
            displayProducts(filtered);
        }
    });
});

// Initial Load
displayProducts(products);