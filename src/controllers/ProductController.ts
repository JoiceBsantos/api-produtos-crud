import { Request, Response } from "express";
import { ProductModel } from "../models/ProductModel";

export async function getProducts(req: Request, res: Response) {
  try {
    const products = await ProductModel.getProducts();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao buscar produtos" });
  }
}

export async function createProduct(req: Request, res: Response) {
  try {
    const { name, price, stock } = req.body;

    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({ message: "Name, price e stock são obrigatórios" });
    }

    await ProductModel.createProduct(name, Number(price), Number(stock));
    res.status(201).json({ message: "Produto criado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao criar produto" });
  }
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { name, price, stock } = req.body;

    if (!id || !name || price === undefined || stock === undefined) {
      return res.status(400).json({ message: "Id, name, price e stock são obrigatórios" });
    }

    await ProductModel.updateProduct(id, name, Number(price), Number(stock));
    res.json({ message: "Produto atualizado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao atualizar produto" });
  }
}

export async function deleteProduct(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "Id é obrigatório" });
    }

    await ProductModel.deleteProduct(id);
    res.json({ message: "Produto deletado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao deletar produto" });
  }
}
