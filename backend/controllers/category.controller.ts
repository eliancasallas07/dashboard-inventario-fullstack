import type { Request, Response, NextFunction } from "express";
import { Category } from "../models/category.model";

/*Funcion para listar categoria*/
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

/*Funcion categoría por ID */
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

/*Funcion crear categoría*/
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

/*Funcion actualizar categoría */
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

/*Funcion elimianr categoría*/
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
