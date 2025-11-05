const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// Login yönlendirme
app.post('/login', async (req, res) => {
  try {
    const response = await axios.post('http://user-service:4001/login', req.body);
    res.json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    res.status(status).json({ error: error.response?.data || error.message });
  }
});

// Ürün listesi yönlendirme
app.get('/products', async (req, res) => {
  try {
    const response = await axios.get('http://product-service:4002/products');
    res.json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    res.status(status).json({ error: error.response?.data || error.message });
  }
});

// Sipariş oluşturma
app.post('/orders', async (req, res) => {
  try {
    const response = await axios.post('http://order-service:4003/orders', req.body);
    res.json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    res.status(status).json({ error: error.response?.data || error.message });
  }
});

app.get('/orders/user/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    // Siparişleri order-service'den al
    const ordersResponse = await axios.get(`http://order-service:4003/orders/user/${userId}`);
    const orders = ordersResponse.data;

    if (!Array.isArray(orders) || orders.length === 0) {
      return res.json([]);  // Sipariş yoksa boş liste döner
    }

    // Siparişlerdeki productId'leri topla, tekrarlayanları kaldır
    const productIds = [...new Set(orders.map(order => order.productId))];

    if (productIds.length === 0) {
      // Ürün bilgisi yoksa siparişleri olduğu gibi gönder
      return res.json(orders.map(order => ({ ...order, product: null })));
    }

    // product-service'den ürün detaylarını toplu şekilde al
    const productsResponse = await axios.post('http://product-service:4002/products/bulk', { ids: productIds });
    const products = productsResponse.data;

    // Siparişleri ürün detayları ile eşle
    const ordersWithProducts = orders.map(order => ({
      ...order,
      product: products.find(p => p.id === order.productId) || null,
    }));

    res.json(ordersWithProducts);
  } catch (error) {
    const status = error.response?.status || 500;
    res.status(status).json({ error: error.response?.data || error.message });
  }
});


app.listen(3000, () => console.log('API Gateway çalışıyor: http://localhost:3000'));
