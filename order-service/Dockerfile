# user-service/Dockerfile

FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

# Gerekli sistem kütüphaneleri (OpenSSL vb.)
RUN apt-get update -y && apt-get install -y openssl libssl-dev

# Proje dosyalarını kopyala
COPY . .

# Prisma generate
RUN npx prisma generate

CMD ["node", "index.js"]
