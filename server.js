const express = require('express');
const app = express();

// Kailangan ito para mabasa ang form submission sa POST /tasks
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Environment Variables (Galing sa Render Dashboard)
const PORT = process.env.PORT || 3000;
const STUDENT_OWNER = process.env.STUDENT_OWNER || 'Local Student';
const APP_ENV = process.env.APP_ENV || 'Development';

// Sample initial tasks array
let tasks = [
  { id: 1, title: 'Initialize Cloud Repository', status: 'Completed' }
];

// 1. Main Web Interface Route
app.get('/', (req, res) => {
  const taskItems = tasks
    .map(t => <li><strong>#${t.id}</strong> - ${t.title} <em>[${t.status}]</em></li>)
    .join('');

  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>TaskFlow Cloud System</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f8fafc; padding: 40px; color: #1e293b; }
    .container { max-width: 650px; margin: auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    .badge { background: #0284c7; color: white; padding: 4px 10px; border-radius: 4px; font-size: 12px; text-transform: uppercase; }
    input[type="text"] { width: 70%; padding: 8px; margin-right: 8px; }
    button { padding: 8px 14px; background: #16a34a; color: white; border: none; border-radius: 4px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="container">
    <h1>TaskFlow Cloud System <span class="badge">${APP_ENV}</span></h1>
    <p><strong>System Administrator:</strong> ${STUDENT_OWNER}</p>
    <p><strong>Server Timestamp:</strong> ${new Date().toISOString()}</p>
    <hr>
    <h3>Add New Deployment Task</h3>
    <form method="POST" action="/tasks">
      <input type="text" name="title" placeholder="Enter task description..." required />
      <button type="submit">Add Task</button>
    </form>
    <h3>Active System Tasks</h3>
    <ul>${taskItems}</ul>
    <p><small>API Endpoint: <a href="/api/tasks">/api/tasks</a></small></p>
  </div>
</body>
</html>
  `);
});

// 2. Form Submission Handler (Create Task)
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (title && title.trim() !== '') {
    tasks.push({
      id: tasks.length + 1,
      title: title.trim(),
      status: 'Pending'
    });
  }
  res.redirect('/');
});

// 3. REST API JSON Endpoint
app.get('/api/tasks', (req, res) => {
  res.json({
    owner: STUDENT_OWNER,
    environment: APP_ENV,
    totalTasks: tasks.length,
    tasks: tasks
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});