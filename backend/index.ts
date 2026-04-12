import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/product.routes'; 
import userRoutes from "./routes/user.routes";
import categoryRoutes from "./routes/category.routes";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth.routes";
import { errorHandler } from "./middlewares/errorHandler.middleware";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares base de la API.
app.use(cors());
app.use(express.json());


// Rutas
app.use('/api/productos', productRoutes);
app.use("/api/usuarios", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/auth", authRoutes);

app.get('/', (_req, res) => {
  res.send('API Dashboard Inventario funcionando');
});

app.use(errorHandler);

// Inicializa la conexion a base de datos antes de aceptar trafico.
connectDB();

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
