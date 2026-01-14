const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const ul = document.querySelector('#todo-list');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // sahifa refresh bo‘lishini oldini oladi

  if (input.value.trim() === '') {
    alert('Ish yozing!');
    return;
  }

  const li = document.createElement('li');

  // Task matni span ichida bo‘ladi
  const liText = document.createElement('span');
  liText.textContent = input.value;

  // Completed qilish (ustiga bosilganda)
  liText.addEventListener('click', function () {
    liText.classList.toggle('completed');
  });

  // Delete tugmasi
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '❌';
  deleteBtn.addEventListener('click', function (e) {
    e.stopPropagation(); // li click eventiga aralashmasin
    li.remove();
  });

  li.appendChild(liText);
  li.appendChild(deleteBtn);
  ul.appendChild(li);

  input.value = ''; // inputni tozalash
});

