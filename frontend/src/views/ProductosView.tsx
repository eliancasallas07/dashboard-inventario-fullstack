import React, { useCallback, useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  createProduct,
  deleteProduct,
  getProductsPaginated,
  updateProduct,
} from "../api/productApi";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

type Product = {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  category: string;
  price: number;
  stock: number;
  images?: string[];
  creationAt: string;
};

type ProductForm = {
  title: string;
  description: string;
  category: string;
  price: string;
  stock: string;
  images: string;
};

const initialForm: ProductForm = {
  title: "",
  description: "",
  category: "",
  price: "",
  stock: "",
  images: "",
};

const ProductosView: React.FC = () => {
  // Estado principal de listado y filtros.
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Estado del modal de creacion.
  const [openCreate, setOpenCreate] = useState(false);
  const [createForm, setCreateForm] = useState<ProductForm>(initialForm);
  const [createError, setCreateError] = useState("");
  const [submittingCreate, setSubmittingCreate] = useState(false);

  // Estado del modal de edicion.
  const [openEdit, setOpenEdit] = useState(false);
  const [editingProductId, setEditingProductId] = useState("");
  const [editForm, setEditForm] = useState<ProductForm>(initialForm);
  const [editError, setEditError] = useState("");
  const [submittingEdit, setSubmittingEdit] = useState(false);

  // Estado del modal de eliminacion.
  const [openDelete, setOpenDelete] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState("");
  const [deletingProductTitle, setDeletingProductTitle] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [submittingDelete, setSubmittingDelete] = useState(false);

  const [successMsg, setSuccessMsg] = useState("");

  // Consulta paginada con filtros y token de sesion.
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = sessionStorage.getItem("token") || "";
      const data = await getProductsPaginated({
        offset: page * rowsPerPage,
        limit: rowsPerPage,
        search,
        dateFrom,
        dateTo,
        token,
      });

      setProducts(data.products || []);
      setTotal(data.total || 0);
    } catch {
      setProducts([]);
      setTotal(0);
      setError("No se pudieron cargar los productos.");
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, search, dateFrom, dateTo]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Reutiliza la misma logica de cambio para formularios de crear y editar.
  const handleInput =
    (mode: "create" | "edit", field: keyof ProductForm) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (mode === "create") {
        setCreateForm((prev) => ({ ...prev, [field]: e.target.value }));
      } else {
        setEditForm((prev) => ({ ...prev, [field]: e.target.value }));
      }
    };

  const validateForm = (form: ProductForm): string => {
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.category.trim() ||
      !form.price.trim() ||
      !form.stock.trim()
    ) {
      return "Completa todos los campos obligatorios.";
    }

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (Number.isNaN(price) || price < 0) {
      return "El precio debe ser un número válido mayor o igual a 0.";
    }

    if (Number.isNaN(stock) || stock < 0) {
      return "El stock debe ser un número válido mayor o igual a 0.";
    }

    return "";
  };

  const mapFormToPayload = (form: ProductForm) => {
    const images = form.images
      .split(",")
      .map((img) => img.trim())
      .filter(Boolean);

    return {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      images,
    };
  };

  // Flujo de alta: valida, crea y refresca la tabla.
  const handleCreateProduct = async () => {
    setCreateError("");
    setSuccessMsg("");

    const validationError = validateForm(createForm);
    if (validationError) {
      setCreateError(validationError);
      return;
    }

    try {
      setSubmittingCreate(true);

      const token = sessionStorage.getItem("token") || "";
      await createProduct(mapFormToPayload(createForm), token);

      setOpenCreate(false);
      setCreateForm(initialForm);
      setSuccessMsg("Producto creado correctamente.");
      setPage(0);
      await fetchProducts();
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      setCreateError(backendMessage || "No se pudo crear el producto.");
    } finally {
      setSubmittingCreate(false);
    }
  };

  const openEditModal = (product: Product) => {
    setEditError("");
    setSuccessMsg("");

    const id = product._id || product.id || "";
    if (!id) return;

    setEditingProductId(id);
    setEditForm({
      title: product.title || "",
      description: product.description || "",
      category: product.category || "",
      price: String(product.price ?? ""),
      stock: String(product.stock ?? ""),
      images: (product.images || []).join(", "),
    });
    setOpenEdit(true);
  };

  // Flujo de edicion: valida, actualiza y vuelve a consultar.
  const handleEditProduct = async () => {
    setEditError("");
    setSuccessMsg("");

    if (!editingProductId) {
      setEditError("No se encontró el id del producto a editar.");
      return;
    }

    const validationError = validateForm(editForm);
    if (validationError) {
      setEditError(validationError);
      return;
    }

    try {
      setSubmittingEdit(true);

      const token = sessionStorage.getItem("token") || "";
      await updateProduct(editingProductId, mapFormToPayload(editForm), token);

      setOpenEdit(false);
      setEditingProductId("");
      setEditForm(initialForm);
      setSuccessMsg("Producto actualizado correctamente.");
      await fetchProducts();
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      setEditError(backendMessage || "No se pudo actualizar el producto.");
    } finally {
      setSubmittingEdit(false);
    }
  };

  const openDeleteModal = (product: Product) => {
    const id = product._id || product.id || "";
    if (!id) return;

    setDeleteError("");
    setSuccessMsg("");
    setDeletingProductId(id);
    setDeletingProductTitle(product.title || "este producto");
    setOpenDelete(true);
  };

  // Flujo de eliminacion logica con recarga condicional de pagina.
  const handleDeleteProduct = async () => {
    setDeleteError("");
    setSuccessMsg("");

    if (!deletingProductId) {
      setDeleteError("No se encontró el id del producto a eliminar.");
      return;
    }

    try {
      setSubmittingDelete(true);

      const token = sessionStorage.getItem("token") || "";
      await deleteProduct(deletingProductId, token);

      setOpenDelete(false);
      setDeletingProductId("");
      setDeletingProductTitle("");
      setSuccessMsg("Producto eliminado correctamente.");

      if (products.length === 1 && page > 0) {
        setPage((prev) => prev - 1);
      } else {
        await fetchProducts();
      }
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      setDeleteError(backendMessage || "No se pudo eliminar el producto.");
    } finally {
      setSubmittingDelete(false);
    }
  };

  return (
    <Layout>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Productos
      </Typography>

      <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <Grid item>
          <TextField
            label="Buscar por título"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            size="small"
          />
        </Grid>

        <Grid item>
          <TextField
            label="Desde"
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(0);
            }}
            size="small"
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid item>
          <TextField
            label="Hasta"
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setPage(0);
            }}
            size="small"
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid item>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              setCreateError("");
              setOpenCreate(true);
            }}
          >
            Nuevo producto
          </Button>
        </Grid>
      </Grid>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {successMsg && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMsg}
        </Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Título</TableCell>
              <TableCell>Categoría</TableCell>
              <TableCell>Precio</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Fecha de creación</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No hay productos para mostrar
                </TableCell>
              </TableRow>
            ) : (
              products.map((p) => (
                <TableRow key={p._id || p.id}>
                  <TableCell>{p.title}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>${p.price}</TableCell>
                  <TableCell>{p.stock}</TableCell>
                  <TableCell>
                    {new Date(p.creationAt).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: 1,
                        minWidth: { sm: 170 },
                      }}
                    >
                      <Button
                        size="small"
                        variant="contained"
                        color="primary"
                        onClick={() => openEditModal(p)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="error"
                        onClick={() => openDeleteModal(p)}
                      >
                        Eliminar
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 20]}
          labelRowsPerPage="Filas por página:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} de ${count !== -1 ? count : `más de ${to}`}`
          }
          getItemAriaLabel={(type) => {
            if (type === "first") return "Primera página";
            if (type === "last") return "Última página";
            if (type === "next") return "Página siguiente";
            return "Página anterior";
          }}
        />
      </TableContainer>

      <Dialog
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Nuevo producto</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1, display: "grid", gap: 2 }}>
            <TextField
              label="Título"
              value={createForm.title}
              onChange={handleInput("create", "title")}
              fullWidth
            />
            <TextField
              label="Descripción"
              value={createForm.description}
              onChange={handleInput("create", "description")}
              fullWidth
              multiline
              minRows={2}
            />
            <TextField
              label="Categoría"
              value={createForm.category}
              onChange={handleInput("create", "category")}
              fullWidth
            />
            <TextField
              label="Precio"
              type="number"
              value={createForm.price}
              onChange={handleInput("create", "price")}
              fullWidth
            />
            <TextField
              label="Stock"
              type="number"
              value={createForm.stock}
              onChange={handleInput("create", "stock")}
              fullWidth
            />
            <TextField
              label="Imágenes (URLs separadas por coma)"
              value={createForm.images}
              onChange={handleInput("create", "images")}
              fullWidth
            />
            {createError && <Alert severity="error">{createError}</Alert>}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpenCreate(false)}
            disabled={submittingCreate}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleCreateProduct}
            variant="contained"
            disabled={submittingCreate}
          >
            {submittingCreate ? "Guardando..." : "Guardar"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Editar producto</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1, display: "grid", gap: 2 }}>
            <TextField
              label="Título"
              value={editForm.title}
              onChange={handleInput("edit", "title")}
              fullWidth
            />
            <TextField
              label="Descripción"
              value={editForm.description}
              onChange={handleInput("edit", "description")}
              fullWidth
              multiline
              minRows={2}
            />
            <TextField
              label="Categoría"
              value={editForm.category}
              onChange={handleInput("edit", "category")}
              fullWidth
            />
            <TextField
              label="Precio"
              type="number"
              value={editForm.price}
              onChange={handleInput("edit", "price")}
              fullWidth
            />
            <TextField
              label="Stock"
              type="number"
              value={editForm.stock}
              onChange={handleInput("edit", "stock")}
              fullWidth
            />
            <TextField
              label="Imágenes (URLs separadas por coma)"
              value={editForm.images}
              onChange={handleInput("edit", "images")}
              fullWidth
            />
            {editError && <Alert severity="error">{editError}</Alert>}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)} disabled={submittingEdit}>
            Cancelar
          </Button>
          <Button
            onClick={handleEditProduct}
            variant="contained"
            disabled={submittingEdit}
          >
            {submittingEdit ? "Guardando..." : "Guardar cambios"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <Typography sx={{ mt: 1 }}>
            ¿Estás seguro de que deseas eliminar "{deletingProductTitle}"?
          </Typography>
          {deleteError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {deleteError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpenDelete(false)}
            disabled={submittingDelete}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleDeleteProduct}
            variant="contained"
            color="error"
            disabled={submittingDelete}
          >
            {submittingDelete ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default ProductosView;
