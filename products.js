import { supabase } from './supabase.js?v=2';

const params = new URLSearchParams(window.location.search);

const category = params.get('category') || '';
const search = params.get('search') || '';

const title = document.getElementById('products-title');
const grid = document.getElementById('products-grid');

const categoryTitles = { Toy: 'Toys', Accessory: 'Accessories' };

if (category) {
    title.textContent = categoryTitles[category] || category;
} else if (search) {
    title.textContent = `Results for “${search}”`;
    document.querySelector('input[name="search"]').value = search;
}

// Underline the current section in the nav
if (!search) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkCategory = new URL(link.href).searchParams.get('category') || '';
        if (linkCategory === category) {
            link.setAttribute('aria-current', 'page');
        }
    });
}

function showMessage(text) {
    const message = document.createElement('p');
    message.className = 'message';
    message.textContent = text;
    grid.replaceChildren(message);
}

async function loadProducts() {
    let query = supabase.from('product').select('*');

    if (category) {
        query = query.eq('Category', category);
    }

    if (search) {
        query = query.ilike('ProductName', `%${search}%`);
    }

    const { data, error } = await query.order('ProductID');

    grid.replaceChildren();

    if (error) {
        console.error(error);
        showMessage('We can’t load the products right now. Please try again later.');
        return;
    }

    if (!data || data.length === 0) {
        showMessage('No products found.');
        return;
    }

    data.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';

        const photo = document.createElement('div');
        photo.className = 'product-photo';

        if (product.Image) {
            const image = document.createElement('img');
            image.src = `img/products/${encodeURIComponent(product.Image)}`;
            image.className = 'product-img';
            image.alt = product.ProductName;
            image.loading = 'lazy';
            photo.appendChild(image);
        } else {
            photo.classList.add('no-photo');
            photo.textContent = 'No photo yet';
        }

        const name = document.createElement('h2');
        name.textContent = product.ProductName;

        const price = document.createElement('div');
        price.className = 'price';
        price.textContent = `฿${Number(product.Price).toFixed(2)}`;

        const stock = document.createElement('div');
        stock.className = 'stock';
        stock.textContent = product.StockQuantity > 0
            ? `${product.StockQuantity} in stock`
            : 'Out of stock';

        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = 'Add to cart';

        card.append(photo, name, price, stock, button);
        grid.appendChild(card);
    });
}

loadProducts();