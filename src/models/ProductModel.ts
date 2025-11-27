import { pool } from "../database/connection";

export interface Product {
  id?: number;
  name: string;
  price: number;
  stock: number;
}

export const ProductModel = {
  async getProducts(): Promise<Product[]> {
    const [rows] = await pool.query("SELECT * FROM products");
    return rows as Product[];
  },

  async createProduct(name: string, price: number, stock: number): Promise<void> {
    await pool.query(
      "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
      [name, price, stock]
    );
  },

  async updateProduct(id: number, name: string, price: number, stock: number): Promise<void> {
    await pool.query(
      "UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?",
      [name, price, stock, id]
    );
  },

  async deleteProduct(id: number): Promise<void> {
    await pool.query("DELETE FROM products WHERE id = ?", [id]);
  }
};
