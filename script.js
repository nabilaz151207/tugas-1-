const form = document.getElementById('form');
const list = document.getElementById('participant-list');
const empty = document.getElementById('empty-state');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const char = document.getElementById('character').value;

    if (name.trim() === "") return;

    if (empty) empty.style.display = 'none';

    const row = document.createElement('div');
    row.className = "participant-row";
    
    row.innerHTML = `
        <div class="participant-info">
            <p class="participant-name">${name}</p>
            <p class="participant-email">${email}</p>
        </div>
        <span class="participant-badge">
            ${char}
        </span>
    `;

    list.prepend(row);

    form.reset();
});