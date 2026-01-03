async function addStudent() {
  const student = {
    id: document.getElementById('id').value,
    name: document.getElementById('name').value,
    dept: document.getElementById('dept').value,
    age: document.getElementById('age').value
  };

  await fetch('http://localhost:3000/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  });

  loadStudents();
}

async function loadStudents() {
  const res = await fetch('http://localhost:3000/students');
  const data = await res.json();
  document.getElementById('count').innerText = data.length;
}

loadStudents();