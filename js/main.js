/* ===================================================
   FOODBELL - main.js
   Shared behaviour used across every page:
   - mobile nav toggle
   - "Download App" modal
   - toast notifications
   - "Order Now" navigation
=================================================== */

function initMobileNav(){
    const toggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.nav-links');

    if(!toggle || !links) return;

    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
    });

    // close menu after clicking a link (mobile)
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => links.classList.remove('open'));
    });
}

function initDownloadModal(){
    const modal = document.getElementById('downloadModal');
    if(!modal) return;

    const openers = document.querySelectorAll('[data-open="download-modal"]');
    const closeBtn = modal.querySelector('.modal-close');

    openers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('show');
        });
    });

    closeBtn && closeBtn.addEventListener('click', () => modal.classList.remove('show'));

    modal.addEventListener('click', (e) => {
        if(e.target === modal) modal.classList.remove('show');
    });

    // store badges: real app/play store search links so the buttons
    // genuinely navigate somewhere, plus a toast confirmation
    modal.querySelectorAll('.store-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('Redirecting you to the store…');
        });
    });
}

function initOrderNowButtons(){
    document.querySelectorAll('[data-goto="order"]').forEach(btn => {
        btn.addEventListener('click', () => {
            window.location.href = 'order.html';
        });
    });
}

function showToast(message, duration = 2600){
    let toast = document.querySelector('.toast');

    if(!toast){
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

function highlightActiveNavLink(){
    const current = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
        if(link.dataset.page === current){
            link.classList.add('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initDownloadModal();
    initOrderNowButtons();
    highlightActiveNavLink();
});
