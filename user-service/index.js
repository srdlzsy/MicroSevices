const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ message: 'Login successful', user });
});

app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await prisma.user.create({ data: { username, password } });
    res.json({ message: 'User registered', user });
  } catch (error) {
    res.status(400).json({ error: 'Username already exists' });
  }
});

app.listen(4001, () => console.log('User Service running on port 4001'));
