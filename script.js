// Navigation between sections
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        document.getElementById(targetId).classList.add('active');
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});

// Project Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Show selected tab
        document.getElementById(tabId + '-tab').classList.add('active');
        
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(tab => tab.classList.remove('active'));
        this.classList.add('active');
    });
});

// To-Do List with Local Storage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;
        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => removeTask(index));
        
        li.appendChild(removeBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
    loadTasks();
}

function removeTask(index) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks();
}

document.getElementById('addTaskBtn').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTask();
});

// Load tasks on page load
loadTasks();

// Product Listing with Filtering and Sorting
const products = [
    { name: 'Laptop', category: 'Electronics', price: 999, rating: 4.5 },
    { name: 'Book: JavaScript Guide', category: 'Books', price: 29, rating: 4.8 },
    { name: 'T-Shirt', category: 'Clothing', price: 19, rating: 3.9 },
    { name: 'Smartphone', category: 'Electronics', price: 699, rating: 4.7 },
    { name: 'Novel', category: 'Books', price: 15, rating: 4.2 },
    { name: 'Jeans', category: 'Clothing', price: 49, rating: 4.0 },
    { name: 'Headphones', category: 'Electronics', price: 199, rating: 4.3 },
    { name: 'Cookbook', category: 'Books', price: 25, rating: 4.6 }
];

function renderProducts(filteredProducts) {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <h4>${product.name}</h4>
            <p>Category: ${product.category}</p>
            <p>Price: $${product.price}</p>
            <p>Rating: ${product.rating}/5</p>
        `;
        productList.appendChild(card);
    });
}

function filterAndSortProducts() {
    let filtered = [...products];
    
    // Filter by category
    const category = document.getElementById('categoryFilter').value;
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    
    // Filter by price
    const priceRange = document.getElementById('priceFilter').value;
    if (priceRange) {
        if (priceRange === '0-50') filtered = filtered.filter(p => p.price <= 50);
        else if (priceRange === '51-100') filtered = filtered.filter(p => p.price > 50 && p.price <= 100);
        else if (priceRange === '101+') filtered = filtered.filter(p => p.price > 100);
    }
    
    // Sort
    const sortOption = document.getElementById('sortOption').value;
    if (sortOption === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);
    else if (sortOption === 'rating-asc') filtered.sort((a, b) => a.rating - b.rating);
    else if (sortOption === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortOption === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    
    renderProducts(filtered);
}

// Event listeners for filters
document.getElementById('categoryFilter').addEventListener('change', filterAndSortProducts);
document.getElementById('priceFilter').addEventListener('change', filterAndSortProducts);
document.getElementById('sortOption').addEventListener('change', filterAndSortProducts);

// Initial render
renderProducts(products);

// Contact Form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Message sent! (This is a demo - in a real app, this would send to a server.)');
    this.reset();
});