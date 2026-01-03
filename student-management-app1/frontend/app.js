const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let students = []; // in-memory data

// GET all students
app.get('/students', (req, res) => {
  res.json(students);
});

// ADD student
app.post('/students', (req, res) => {
  students.push(req.body);
  res.json({ message: 'Student added' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});