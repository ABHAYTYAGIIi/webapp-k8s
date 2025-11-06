const form = document.getElementById('item-form');
const itemList = document.getElementById('item-list');

// Use relative path; Ingress will route /api to backend
const API_URL = '/api/items';

async function fetchItems() {
  const res = await fetch(API_URL);
  const items = await res.json();
  itemList.innerHTML = '';
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - Quantity: ${item.quantity}`;
    itemList.appendChild(li);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const quantity = parseInt(document.getElementById('quantity').value);
  await fetch(API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name, quantity})
  });
  form.reset();
  fetchItems();
});

fetchItems();

