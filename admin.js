const STORAGE_KEY = 'coffeeShopData';
const IMGBB_API_KEY = '2ec435b2e46a0d15a84ef2a3aa693db1'; 

// --- Authentication ---
function checkAuth() {
    const pass = document.getElementById('password-input').value;
    if (pass === 'admin') {
        document.getElementById('login-overlay').style.display = 'none';
        document.getElementById('admin-content').style.filter = 'none';
        loadAdminData();
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
}

function logout() {
    location.reload();
}

// --- Data Management ---
let currentData = {};

function loadAdminData() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        currentData = JSON.parse(stored);
    } else {
        // Fallback if localstorage is empty
        currentData = { shopInfo: { name: '', tagline: '', description: '' }, menu: [] };
    }

    // Populate Settings
    document.getElementById('shop-name').value = currentData.shopInfo.name;
    document.getElementById('shop-tagline').value = currentData.shopInfo.tagline;
    document.getElementById('shop-desc').value = currentData.shopInfo.description;

    renderAdminMenu();
}

function saveSettings() {
    currentData.shopInfo.name = document.getElementById('shop-name').value;
    currentData.shopInfo.tagline = document.getElementById('shop-tagline').value;
    currentData.shopInfo.description = document.getElementById('shop-desc').value;
    
    persistData();
    showToast("General Settings Saved!");
}

// --- Menu CRUD ---
function renderAdminMenu() {
    const list = document.getElementById('admin-menu-list');
    list.innerHTML = '';

    currentData.menu.forEach(item => {
        const row = document.createElement('div');
        row.className = 'list-row';
        row.innerHTML = `
            <div style="display:flex; align-items:center; gap: 10px;">
                <img src="${item.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                <span>${item.name} - $${item.price}</span>
            </div>
            <div class="list-actions">
                <button class="btn" onclick="editItem(${item.id})">Edit</button>
                <button class="btn delete-btn" onclick="deleteItem(${item.id})">Delete</button>
            </div>
        `;
        list.appendChild(row);
    });
}

async function saveMenuItem() {
    const btn = document.getElementById('save-item-btn');
    const originalText = btn.textContent;
    btn.textContent = "Processing...";
    btn.disabled = true;

    try {
        const id = document.getElementById('item-id').value;
        const name = document.getElementById('item-name').value;
        const price = document.getElementById('item-price').value;
        const desc = document.getElementById('item-desc').value;
        const fileInput = document.getElementById('item-image-file');
        let imageUrl = document.getElementById('item-image-url').value;

        // Validation
        if (!name || !price) {
            alert("Name and Price are required.");
            throw new Error("Validation failed");
        }

        // Handle Image Upload if file exists
        if (fileInput.files.length > 0) {
            imageUrl = await uploadImage(fileInput.files[0]);
        } else if (!imageUrl) {
            // Default placeholder if no URL and no file
            imageUrl = 'https://via.placeholder.com/400x300?text=Coffee';
        }

        const itemObj = {
            id: id ? parseInt(id) : Date.now(),
            name,
            price,
            description: desc,
            image: imageUrl
        };

        if (id) {
            // Update existing
            const index = currentData.menu.findIndex(x => x.id == id);
            currentData.menu[index] = itemObj;
            showToast("Item Updated!");
        } else {
            // Add new
            currentData.menu.push(itemObj);
            showToast("Item Added!");
        }

        persistData();
        resetForm();

    } catch (error) {
        console.error(error);
        if(error.message !== "Validation failed") alert("Error saving item. Check console.");
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

function editItem(id) {
    const item = currentData.menu.find(x => x.id == id);
    if (!item) return;

    document.getElementById('item-id').value = item.id;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-desc').value = item.description;
    document.getElementById('item-image-url').value = item.image;
    document.getElementById('item-image-file').value = ""; // Clear file input

    document.getElementById('form-title').textContent = "Edit Item";
    document.getElementById('save-item-btn').textContent = "Update Item";
    document.getElementById('cancel-edit-btn').style.display = "inline-block";
    
    // Scroll to form
    document.getElementById('form-title').scrollIntoView({ behavior: 'smooth' });
}

function deleteItem(id) {
    if(confirm('Are you sure you want to delete this item?')) {
        currentData.menu = currentData.menu.filter(x => x.id != id);
        persistData();
        showToast("Item Deleted");
    }
}

function resetForm() {
    document.getElementById('item-id').value = '';
    document.getElementById('item-name').value = '';
    document.getElementById('item-price').value = '';
    document.getElementById('item-desc').value = '';
    document.getElementById('item-image-url').value = '';
    document.getElementById('item-image-file').value = '';

    document.getElementById('form-title').textContent = "Add New Item";
    document.getElementById('save-item-btn').textContent = "Add Item";
    document.getElementById('cancel-edit-btn').style.display = "none";
}

function persistData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
    renderAdminMenu();
}

// --- Utilities ---
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ImgBB Upload Function
async function uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: formData
    });

    const data = await response.json();
    if (data.success) {
        return data.data.url;
    } else {
        throw new Error('Image upload failed');
    }
}