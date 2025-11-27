# API de Produtos - CRUD Completo

## Passos

1. Copie `.env.example` para `.env` e configure as variáveis de ambiente.
2. Crie o banco e a tabela no MySQL:

```sql
CREATE DATABASE mydb;
USE mydb;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL
);
```

3. Instale as dependências:

```bash
npm install
```

4. Rode em desenvolvimento:

```bash
npm run dev
```
