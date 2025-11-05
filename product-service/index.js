const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

app.get('/products', async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});

app.post('/products', async (req, res) => {
  const { name, price } = req.body;
  const product = await prisma.product.create({ data: { name, price } });
  res.json({ message: 'Product added', product });
});

// Bulk ürün sorgulama endpoint'i
app.post('/products/bulk', async (req, res) => {
  const { ids } = req.body;

  if (!Array.isArray(ids)) {
    return res.status(400).json({ error: 'ids bir dizi olmalıdır.' });
  }

  try {
    const products = await prisma.product.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(4002, () => console.log('Product Service çalışıyor: http://localhost:4002'));
