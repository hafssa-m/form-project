(function immediatetApp() {
  const form = document.getElementById('entry-form');
  const tableBody = document.getElementById('table-body');
  const search = document.getElementById('search');
  const nameInput = document.getElementById('name');
  const categoryInput = document.getElementById('category');
  let entries = JSON.parse(localStorage.getItem('entries')) || [];

  renderTable(entries);
  const saveEntry = function (entry) {
    entries.push(entry);
    localStorage.setItem('entries', JSON.stringify(entries));
    renderTable(entries);

    setTimeout(() => {
      alert('Entry saved successfully!');
    }, 500);
  };


  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const description = document.getElementById('description').value.trim();
    const category = categoryInput.value.trim();

    if (name && description && category) {
      saveEntry({ name, description, category });
      form.reset();
    }
  });

  search.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    const filtered = entries.filter(entry =>
      entry.name.toLowerCase().includes(query) ||
      entry.category.toLowerCase().includes(query)
    );
    renderTable(filtered);
  });

  search.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      alert(`Searching for: ${this.value}`);
    }
  });

  nameInput.addEventListener('focus', () => {
    nameInput.style.border = '2px solid #d8b4f8';
  });

  nameInput.addEventListener('blur', () => {
    nameInput.style.border = 'none';
  });

  function renderTable(data) {
    tableBody.innerHTML = '';

    data.forEach((entry, index) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${entry.name}</td>
        <td>${entry.description}</td>
        <td>${entry.category}</td>
        <td>
          <button class="action-btn add-btn" onclick="addEntry(${index})">Add</button>
          <button class="action-btn delete-btn" onclick="deleteEntry(${index})">Delete</button>
        </td>
      `;

      tableBody.appendChild(row);
    });
  }

  window.deleteEntry = function (index) {
    entries.splice(index, 1);
    localStorage.setItem('entries', JSON.stringify(entries));
    renderTable(entries);
  };

  window.addEntry = function (index) {
    const row = tableBody.children[index];
    row.classList.toggle('highlight');
    alert(`You clicked "Add" for: ${entries[index].name}`);
  };
})();
