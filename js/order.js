/* ===================================================
   FOODBELL - order.js
   Cart state lives in memory for the current page visit.
=================================================== */

const menuItems = [
    { id: 'pizza',       name: 'Italian Pizza',        emoji: '🍕', price: 299, desc: 'Cheesy pizza with fresh toppings and crispy crust.' },
    { id: 'burger',      name: 'Classic Burger',       emoji: '🍔', price: 199, desc: 'Juicy grilled burger loaded with premium ingredients.' },
    { id: 'noodles',     name: 'Asian Noodles',        emoji: '🍜', price: 249, desc: 'Spicy and flavorful noodles prepared by expert chefs.' },
    { id: 'sushi',       name: 'Sushi Platter',        emoji: '🍣', price: 349, desc: 'Fresh assorted sushi rolls with wasabi and soy sauce.' },
    { id: 'taco',        name: 'Loaded Tacos',         emoji: '🌮', price: 179, desc: 'Crunchy tacos packed with spiced filling and salsa.' },
    { id: 'dessert',     name: 'Chocolate Cake',       emoji: '🍰', price: 149, desc: 'Rich, moist chocolate cake with a molten center.' },
    { id: 'friedrice',   name: 'Veg Fried Rice',       emoji: '🍚', price: 189, desc: 'Wok-tossed rice with fresh vegetables and soy glaze.' },
    { id: 'friedchicken',name: 'Crispy Fried Chicken', emoji: '🍗', price: 259, desc: 'Golden, crunchy chicken marinated in secret spices.' },
    { id: 'pasta',       name: 'Creamy Alfredo Pasta', emoji: '🍝', price: 279, desc: 'Rich alfredo sauce tossed with penne and herbs.' },
    { id: 'sandwich',    name: 'Grilled Sandwich',     emoji: '🥪', price: 149, desc: 'Toasted sandwich stuffed with veggies and cheese.' },
    { id: 'shawarma',    name: 'Chicken Shawarma',     emoji: '🌯', price: 199, desc: 'Rolled flatbread with grilled chicken and garlic sauce.' },
    { id: 'friesbasket', name: 'Loaded Fries Basket',  emoji: '🍟', price: 159, desc: 'Crispy fries topped with cheese sauce and jalapenos.' },
    { id: 'hotdog',      name: 'Classic Hot Dog',      emoji: '🌭', price: 139, desc: 'Grilled sausage in a soft bun with mustard and ketchup.' },
    { id: 'salad',       name: 'Fresh Garden Salad',   emoji: '🥗', price: 169, desc: 'Crisp greens, cherry tomatoes, and a light vinaigrette.' },
    { id: 'soup',        name: 'Sweet Corn Soup',      emoji: '🍲', price: 129, desc: 'Warm, comforting soup with corn and light spices.' },
    { id: 'biryani',     name: 'Chicken Biryani',      emoji: '🍛', price: 289, desc: 'Fragrant basmati rice layered with spiced chicken.' },
    { id: 'dimsum',      name: 'Steamed Dumplings',    emoji: '🥟', price: 219, desc: 'Delicate dumplings steamed and served with chili oil.' },
    { id: 'ramen',       name: 'Spicy Ramen Bowl',     emoji: '🍜', price: 269, desc: 'Rich broth ramen with egg, veggies, and spicy oil.' },
    { id: 'waffle',      name: 'Belgian Waffle',       emoji: '🧇', price: 179, desc: 'Fluffy waffle drizzled with syrup and fresh berries.' },
    { id: 'donut',       name: 'Glazed Donuts (3pc)',  emoji: '🍩', price: 129, desc: 'Soft, fluffy donuts finished with a sweet glaze.' },
    { id: 'icecream',    name: 'Double Scoop Ice Cream', emoji: '🍨', price: 119, desc: 'Creamy ice cream with your choice of toppings.' },
    { id: 'pancake',     name: 'Stacked Pancakes',     emoji: '🥞', price: 159, desc: 'Fluffy pancake stack with maple syrup and butter.' },
    { id: 'quesadilla',  name: 'Cheesy Quesadilla',    emoji: '🧀', price: 189, desc: 'Grilled tortilla loaded with melted cheese and salsa.' },
    { id: 'kebab',       name: 'Grilled Seekh Kebab',  emoji: '🍢', price: 229, desc: 'Smoky grilled kebabs served with mint chutney.' },
    { id: 'friedegg',    name: 'Egg & Toast Combo',    emoji: '🍳', price: 139, desc: 'Sunny-side eggs with buttered toast and hash browns.' }
];

const DELIVERY_FEE = 40;
const cart = {}; // { itemId: qty }

function formatRupees(amount){
    return '₹' + amount.toLocaleString('en-IN');
}

function renderMenu(){
    const grid = document.getElementById('orderItems');
    if(!grid) return;

    grid.innerHTML = menuItems.map(item => `
        <div class="order-item" data-id="${item.id}">
            <div class="emoji">${item.emoji}</div>
            <div class="order-item-info">
                <h4>${item.name}</h4>
                <p style="color:#777;font-size:0.9rem;">${item.desc}</p>
                <div class="item-price">${formatRupees(item.price)}</div>
            </div>
            <div class="qty-control">
                <button type="button" class="qty-minus" aria-label="Decrease quantity">−</button>
                <span class="qty-value">${cart[item.id] || 0}</span>
                <button type="button" class="qty-plus" aria-label="Increase quantity">+</button>
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.order-item').forEach(el => {
        const id = el.dataset.id;

        el.querySelector('.qty-plus').addEventListener('click', () => changeQty(id, 1));
        el.querySelector('.qty-minus').addEventListener('click', () => changeQty(id, -1));
    });
}

function changeQty(id, delta){
    const current = cart[id] || 0;
    const next = Math.max(0, current + delta);

    if(next === 0){
        delete cart[id];
    } else {
        cart[id] = next;
    }

    renderMenu();
    renderSummary();
}

function renderSummary(){
    const summary = document.getElementById('cartSummary');
    if(!summary) return;

    const entries = Object.entries(cart);
    const rowsEl = document.getElementById('summaryRows');
    const totalsEl = document.getElementById('summaryTotals');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cartBadge = document.getElementById('cartBadge');

    const itemCount = entries.reduce((sum, [, qty]) => sum + qty, 0);

    if(cartBadge){
        cartBadge.textContent = itemCount;
        cartBadge.style.display = itemCount ? 'inline-flex' : 'none';
    }

    if(entries.length === 0){
        rowsEl.innerHTML = `
            <div class="empty-cart">
                <div class="emoji-big">🛒</div>
                <p>Your cart is empty. Add something delicious!</p>
            </div>`;
        totalsEl.innerHTML = '';
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;

    rowsEl.innerHTML = entries.map(([id, qty]) => {
        const item = menuItems.find(m => m.id === id);
        return `
            <div class="summary-row">
                <span>${item.emoji} ${item.name} × ${qty}</span>
                <span>${formatRupees(item.price * qty)}</span>
            </div>`;
    }).join('');

    const subtotal = entries.reduce((sum, [id, qty]) => {
        const item = menuItems.find(m => m.id === id);
        return sum + item.price * qty;
    }, 0);

    const total = subtotal + DELIVERY_FEE;

    totalsEl.innerHTML = `
        <div class="summary-row">
            <span>Delivery fee</span>
            <span>${formatRupees(DELIVERY_FEE)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>${formatRupees(total)}</span>
        </div>`;
}

function initCheckout(){
    const checkoutBtn = document.getElementById('checkoutBtn');
    if(!checkoutBtn) return;

    checkoutBtn.addEventListener('click', () => {
        if(Object.keys(cart).length === 0) return;

        document.getElementById('orderView').style.display = 'none';
        document.getElementById('orderConfirm').classList.add('show');

        const orderNumber = 'FB' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('orderNumber').textContent = orderNumber;

        // reset cart for next order
        Object.keys(cart).forEach(key => delete cart[key]);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    renderSummary();
    initCheckout();
});
