import type { Request, Response, NextFunction } from "express";

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  // Centraliza los errores no controlados y evita exponer detalles en produccion.
  console.error(err);
  const status = err.status || 500;
  const message = err.message || "Error interno del servidor";
  res.status(status).json({
    error: true,
    message,
    details: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};