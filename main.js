const form = document.getElementById('clientForm');
const tableContainer = document.querySelector('.table-container');
const formContainer = document.querySelector('.form-container');
const tableBody = document.getElementById('tableBody');
const backButton = document.getElementById('backButton');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const note = document.getElementById('note').value.trim();

    // Monta a linha com textContent para que o texto digitado nunca seja interpretado como HTML
    const linha = document.createElement('tr');
    [name, email, phone, note || '—'].forEach((valor) => {
        const celula = document.createElement('td');
        celula.textContent = valor;
        linha.appendChild(celula);
    });
    tableBody.replaceChildren(linha);

    formContainer.classList.add('hidden');
    tableContainer.classList.remove('hidden');
});

backButton.addEventListener('click', () => {

    tableContainer.classList.add('hidden');
    formContainer.classList.remove('hidden');

    form.reset();
});
