# Express Microservices Projesi

Bu proje, üç temel mikroservis (User, Product, Order) ve bir API Gateway içermektedir. Servisler Docker Compose ile kolayca ayağa kaldırılabilir.

## Başlangıç

### Proje Klasörüne Gidin

```bash
cd express-proje
```

### Docker Compose ile Çalıştırma

Servis imajlarını oluşturun ve başlatın:

```bash
docker compose build
docker compose up
```

### Servislerin Portları

- **API Gateway:** [http://localhost:3000](http://localhost:3000)
- **User Service:** [http://localhost:4001](http://localhost:4001)
- **Product Service:** [http://localhost:4002](http://localhost:4002)
- **Order Service:** [http://localhost:4003](http://localhost:4003)

### Manuel Çalıştırma (Docker Olmadan)

Her servis klasörüne girip aşağıdaki komutları çalıştırabilirsiniz:

```bash
npm install
npm start
```

