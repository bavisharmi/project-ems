(() => {
    const form = document.getElementById('employeeForm');
    const tableBody = document.querySelector('#employeeTable tbody');
  
    // Helper: format salary nicely with $ and commas
    const formatSalary = (amount) =>
      `$${Number(amount).toLocaleString(undefined, { minimumFractionDigits: 0 })}`;
  
    // Helper: create a table row with animation
    function createEmployeeRow({ name, position, salary }) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${name}</td>
        <td>${position}</td>
        <td>${formatSalary(salary)}</td>
        <td><button class="delete-btn" aria-label="Delete employee ${name}">Delete</button></td>
      `;
  
      // Animate row fade-in
      tr.style.opacity = 0;
      tr.style.transform = 'translateY(15px)';
      requestAnimationFrame(() => {
        tr.style.transition = 'all 300ms ease';
        tr.style.opacity = 1;
        tr.style.transform = 'translateY(0)';
      });
  
      // Delete button with animation
      const deleteBtn = tr.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', () => {
        tr.style.transition = 'all 300ms ease';
        tr.style.opacity = 0;
        tr.style.transform = 'translateX(100%)';
        setTimeout(() => tr.remove(), 300);
      });
  
      return tr;
    }
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const name = form.name.value.trim();
      const position = form.position.value;
      const salary = form.salary.value;
  
      if (!name || !position || !salary) {
        alert('Please fill in all fields before submitting.');
        return;
      }
  
      const newRow = createEmployeeRow({ name, position, salary });
      tableBody.appendChild(newRow);
      form.reset();
      form.name.focus();
    });
  })();
  