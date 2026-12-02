// 1. Fill the project modal with the clicked card's data-* attributes
const projectModal = document.getElementById('projectModal');

projectModal.addEventListener('show.bs.modal', (event) => {
    const data = event.relatedTarget.dataset;

    projectModal.querySelector('#projectModalLabel').textContent = data.title;
    projectModal.querySelector('#projectModalDesc').textContent = data.desc;
    projectModal.querySelector('#projectModalExtra').textContent = data.extra || '';

    [1, 2, 3].forEach((n) => {
        const img = projectModal.querySelector(`#projectModalImage${n}`);
        img.src = data[`image${n}`];
        img.alt = `${data.title} screenshot ${n}`;
    });
});

// 2. Card hover glow: tell the CSS where the cursor is inside the card
document.addEventListener('pointermove', (event) => {
    const card = event.target.closest('.spotlight-card');
    if (!card) return;

    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
});

// 3. QR code on each Webdev card (built from the card's own link)
document.querySelectorAll('#webdev .card').forEach((card) => {
    const link = card.querySelector('a.stretched-link');
    if (!link) return;

    const qrSrc = 'https://api.qrserver.com/v1/create-qr-code/'
        + '?size=240x240&margin=0&qzone=2&color=2b2d33&bgcolor=ffffff'
        + '&data=' + encodeURIComponent(link.href);

    const badge = document.createElement('div');
    badge.className = 'position-absolute top-0 end-0 m-2 p-1 bg-white border rounded-3';
    badge.innerHTML = `<img src="${qrSrc}" width="88" height="88" class="d-block"
        loading="lazy" alt="QR code for ${link.textContent.trim()}">`;

    card.appendChild(badge);
});