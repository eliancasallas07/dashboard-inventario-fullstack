import type { Request, Response, NextFunction } from "express";
import { Category } from "../models/category.model";

// Lista categorias activas para evitar mostrar registros inactivos.
export const getCategories = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categories = await Category.find({ status: "active" });
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// Obtiene una categoria por id validando que siga activa.
export const getCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category || category.status === "inactive") {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }
    res.json(category);
  } catch (error) {
    next(error);
  }
};

// Crea una categoria nueva evitando duplicados por nombre.
export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: "El nombre es obligatorio" });
    }
    const exists = await Category.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "La categoría ya existe" });
    }
    const category = new Category({ name, description });
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

// Actualiza una categoria existente y conserva validaciones del esquema.
export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const category = await Category.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }
    res.json(category);
  } catch (error) {
    next(error);
  }
};

// Elimina logicamente una categoria marcandola como inactiva.
export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndUpdate(
      id,
      { status: "inactive" },
      { new: true },
    );
    if (!category) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }
    res.json({ message: "Categoría eliminada (inactivada)", category });
  } catch (error) {
    next(error);
  }
};
