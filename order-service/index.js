const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

app.post('/orders', async (req, res) => {
  const { userId, productId, quantity } = req.body;
  const order = await prisma.order.create({
    data: { userId, productId, quantity },
  });
  res.json({ message: 'Order created', order });
});

app.get('/orders', async (req, res) => {
  const orders = await prisma.order.findMany();
  res.json(orders);
});

app.get('/orders/user/:userId', async (req, res) => {
  const { userId } = req.params; 

  try {
    const orders = await prisma.order.findMany({
      where: {
        userId: userId, 
      },
    });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Siparişler alınırken hata oluştu.' });
  }
});




app.listen(4003, () => console.log('Order Service çalışıyor: http://localhost:4003'));
