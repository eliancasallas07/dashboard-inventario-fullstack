import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { Card, CardContent, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { getProducts } from "../api/productApi";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const DashboardView: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Carga productos para alimentar KPIs, graficos y tabla de actividad.
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = sessionStorage.getItem("token") || "";
        const data = await getProducts(token);
        setProducts(data.products || data);
      } catch (error) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // KPIs principales del dashboard.
  const totalProductos = products.length;
  const valorInventario = products.reduce((acc, p) => acc + (p.price || 0), 0);
  const categoriaLider = (() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + (p.stock || 0);
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
  })();

  // Distribucion por categoria para el grafico circular.
  const categoriasData = Object.entries(
    products.reduce((acc: Record<string, number>, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#A28EFF",
    "#FF6699",
  ];

  // Ultimos productos creados para la tabla de actividad.

  const ultimosProductos = [...products]
    .sort(
      (a, b) =>
        new Date(b.creationAt).getTime() - new Date(a.creationAt).getTime(),
    )
    .slice(0, 5);

  // Top 5 productos más caros
  const topProductosCaros = [...products]
    .sort((a, b) => (b.price || 0) - (a.price || 0))
    .slice(0, 5)
    .map((p) => ({
      name: p.title,
      price: p.price,
    }));

  return (
    <Layout>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total de productos</Typography>
              <Typography variant="h4">
                {loading ? "..." : totalProductos}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Valor total inventario</Typography>
              <Typography variant="h4">
                {loading ? "..." : `$${valorInventario.toLocaleString()}`}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Categoría líder</Typography>
              <Typography variant="h4">
                {loading ? "..." : categoriaLider}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Gráfico de distribución de categorías */}
      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
        Distribución de productos por categoría
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={categoriasData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {categoriasData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      {/* Gráfico de barras: Top 5 productos más caros */}
      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
        Top 5 productos más caros
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={topProductosCaros}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="price" fill="#8884d8" name="Precio" />
        </BarChart>
      </ResponsiveContainer>

       {/* Tabla con los ultimos: Top 5 productos creados*/}
      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
        Actividad reciente (últimos 5 productos)
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Título</TableCell>
              <TableCell>Categoría</TableCell>
              <TableCell>Precio</TableCell>
              <TableCell>Fecha de creación</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {ultimosProductos.map((p) => (
              <TableRow key={p._id || p.id}>
                <TableCell>{p.title}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>${p.price}</TableCell>
                <TableCell>{new Date(p.creationAt).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Layout>
  );
};

export default DashboardView;
