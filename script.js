const form = document.getElementById('expenseForm');
const table = document.getElementById('expenseTable');

function loadExpenses() {
  fetch('/expenses')
    .then(res => res.json())
    .then(data => {
      table.innerHTML = '<tr><th>Title</th><th>Amount</th><th>Category</th><th>Date</th><th>Action</th></tr>';
      data.forEach(e => {
        table.innerHTML += `<tr>
          <td>${e.title}</td>
          <td>${e.amount}</td>
          <td>${e.category}</td>
          <td>${e.date}</td>
          <td><button onclick="del(${e.id})">Delete</button></td>
        </tr>`;
      });
    });
}

form.onsubmit = e => {
  e.preventDefault();
  fetch('/add', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      title: title.value,
      amount: amount.value,
      category: category.value,
      date: date.value
    })
  }).then(loadExpenses);
};

function del(id) {
  fetch('/delete/' + id, {method: 'DELETE'}).then(loadExpenses);
}

loadExpenses();
