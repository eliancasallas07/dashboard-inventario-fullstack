import type { Request, Response, NextFunction } from "express";
import { Product } from "../models/product.model";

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
  } catch (error) {
    next(error);
  }
};
