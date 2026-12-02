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
