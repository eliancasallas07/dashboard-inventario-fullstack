import type { Request, Response, NextFunction } from "express";
import { Product } from "../models/product.model";

/*Funcion para listar los productos con paginacion, busqueda y filtros*/

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      offset = 0,
      limit = 10,
      search = "",
      startDate,
      endDate,
    } = req.query;

    const query: any = { status: { $ne: "inactive" } };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (startDate || endDate) {
      query.creationAt = {};
      if (startDate) query.creationAt.$gte = new Date(startDate as string);
      if (endDate) query.creationAt.$lte = new Date(endDate as string);
    }

    const products = await Product.find(query)
      .skip(Number(offset))
      .limit(Number(limit))
      .sort({ creationAt: -1 });

    const total = await Product.countDocuments(query);

    res.json({ total, products });
  } catch (error) {
    next(error);
  }
};

/*Funcion para  buscar producto por id*/

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product || product.status === "inactive") {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

/*Funcion para crear productos*/

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      title,
      description,
      price,
      category,
      images = [],
      stock,
      status,
      sku,
    } = req.body;

    if (!title || !description || !price || !category || stock == null) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    const product = new Product({
      title,
      description,
      price,
      category,
      images,
      stock,
      status,
      sku,
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

/*Funcion para actulizar productos*/

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

/*Funcion para eliminar productos*/

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(
      id,
      { status: "inactive" },
      { new: true },
    );

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json({ message: "Producto eliminado (inactivado)", product });
  } catch (error) {
    next(error);
  }
};
