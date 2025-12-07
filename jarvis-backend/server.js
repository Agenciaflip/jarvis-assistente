const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5101;
const JWT_SECRET = process.env.JWT_SECRET || 'jarvis-secret-key-2025-cafe-online';

// Database
const db = new Database(path.join(__dirname, 'jarvis.db'));

// Criar tabelas
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    avatar TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    completed BOOLEAN DEFAULT 0,
    priority TEXT DEFAULT 'medium',
    due_date DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    date DATETIME NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    type TEXT NOT NULL,
    amount REAL NOT NULL,
    description TEXT NOT NULL,
    category TEXT,
    date DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Middleware
app.use(cors());
app.use(express.json());

// Middleware de autenticação
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Verifica se usuário já existe
    const existingUser = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email já cadastrado' });
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar avatar
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0066FF&color=fff`;

    // Inserir usuário
    const result = db.prepare(
      'INSERT INTO users (name, email, password, avatar) VALUES (?, ?, ?, ?)'
    ).run(name, email, hashedPassword, avatar);

    // Gerar token
    const token = jwt.sign({ userId: result.lastInsertRowid }, JWT_SECRET);

    res.json({
      token,
      user: {
        id: result.lastInsertRowid,
        name,
        email,
        avatar
      }
    });
  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({ error: 'Erro ao registrar usuário' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuário
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    // Verificar senha
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    // Gerar token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET);

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
});

// Get user
app.get('/api/auth/me', authMiddleware, (req, res) => {
  try {
    const user = db.prepare('SELECT id, name, email, avatar FROM users WHERE id = ?').get(req.userId);
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar usuário' });
  }
});

// ==================== TASKS ROUTES ====================

// Get all tasks
app.get('/api/tasks', authMiddleware, (req, res) => {
  try {
    const tasks = db.prepare('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar tarefas' });
  }
});

// Create task
app.post('/api/tasks', authMiddleware, (req, res) => {
  try {
    const { title, priority, dueDate } = req.body;

    const result = db.prepare(
      'INSERT INTO tasks (user_id, title, priority, due_date) VALUES (?, ?, ?, ?)'
    ).run(req.userId, title, priority || 'medium', dueDate || null);

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);
    res.json({ task });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar tarefa' });
  }
});

// Toggle task
app.patch('/api/tasks/:id/toggle', authMiddleware, (req, res) => {
  try {
    const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    db.prepare('UPDATE tasks SET completed = ? WHERE id = ?').run(!task.completed, req.params.id);

    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
    res.json({ task: updatedTask });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar tarefa' });
  }
});

// Delete task
app.delete('/api/tasks/:id', authMiddleware, (req, res) => {
  try {
    db.prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar tarefa' });
  }
});

// ==================== EVENTS ROUTES ====================

// Get all events
app.get('/api/events', authMiddleware, (req, res) => {
  try {
    const events = db.prepare('SELECT * FROM events WHERE user_id = ? ORDER BY date ASC').all(req.userId);
    res.json({ events });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar eventos' });
  }
});

// Create event
app.post('/api/events', authMiddleware, (req, res) => {
  try {
    const { title, date, description } = req.body;

    const result = db.prepare(
      'INSERT INTO events (user_id, title, date, description) VALUES (?, ?, ?, ?)'
    ).run(req.userId, title, date, description || null);

    const event = db.prepare('SELECT * FROM events WHERE id = ?').get(result.lastInsertRowid);
    res.json({ event });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar evento' });
  }
});

// Delete event
app.delete('/api/events/:id', authMiddleware, (req, res) => {
  try {
    db.prepare('DELETE FROM events WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar evento' });
  }
});

// ==================== TRANSACTIONS ROUTES ====================

// Get all transactions
app.get('/api/transactions', authMiddleware, (req, res) => {
  try {
    const transactions = db.prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC').all(req.userId);
    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar transações' });
  }
});

// Create transaction
app.post('/api/transactions', authMiddleware, (req, res) => {
  try {
    const { type, amount, description, category, date } = req.body;

    const result = db.prepare(
      'INSERT INTO transactions (user_id, type, amount, description, category, date) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(req.userId, type, amount, description, category || null, date);

    const transaction = db.prepare('SELECT * FROM transactions WHERE id = ?').get(result.lastInsertRowid);
    res.json({ transaction });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar transação' });
  }
});

// Delete transaction
app.delete('/api/transactions/:id', authMiddleware, (req, res) => {
  try {
    db.prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar transação' });
  }
});

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'JARVIS API is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🤖 JARVIS API rodando na porta ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close();
  process.exit(0);
});
