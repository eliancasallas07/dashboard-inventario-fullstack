import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { Card, CardContent, Typography, useMediaQuery, useTheme } from "@mui/material";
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
  LabelList,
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const formatCompactPrice = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      notation: "compact",
      compactDisplay: "short",
      maximumFractionDigits: 1,
    }).format(value);
  };

  const shortenName = (name: string, max = 22) =>
    name.length > max ? `${name.slice(0, max)}...` : name;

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
      fullName: p.title,
      shortName: shortenName(p.title),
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
      <ResponsiveContainer width="100%" height={isMobile ? 320 : 320}>
        <PieChart margin={{ top: isMobile ? 50 : 40, right: isMobile ? 30 : 20, bottom: isMobile ? 130 : 50, left: isMobile ? 30 : 20 }}>
          <Pie
            data={categoriasData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy={isMobile ? "35%" : "50%"}
            outerRadius={isMobile ? 45 : 65}
            fill="#8884d8"
            label={false}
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
        <BarChart
          data={topProductosCaros}
          margin={{ top: 20, right: 16, left: 8, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="shortName"
            tick={false}
            axisLine={false}
            tickLine={false}
            height={10}
          />
          <YAxis tickFormatter={(value) => formatCompactPrice(Number(value))} />
          <Tooltip
            labelFormatter={(_label, payload) => {
              const item = payload?.[0]?.payload as { fullName?: string } | undefined;
              return item?.fullName || "Producto";
            }}
            formatter={(value) => [`$${Number(value).toLocaleString("es-CO")}`, "Precio"]}
          />
          <Legend />
          <Bar dataKey="price" fill="#8884d8" name="Precio">
            {!isMobile && (
              <LabelList
                dataKey="shortName"
                position="insideBottom"
                fill="#ffffff"
                fontSize={11}
              />
            )}
            <LabelList
              dataKey="price"
              position="insideTop"
              fill="#ffffff"
              fontSize={12}
              formatter={(value) => `$${formatCompactPrice(Number(value || 0))}`}
            />
          </Bar>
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
