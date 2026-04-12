import React, { useCallback, useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  createUser,
  deleteUser,
  getUsers,
  type User,
  type UserRole,
  updateUser,
} from "../api/userApi";

type UserForm = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

const initialForm: UserForm = {
  name: "",
  email: "",
  password: "",
  role: "USER",
};

const UsuariosView: React.FC = () => {
  // Estado principal del listado de usuarios.
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Estado del modal de creacion.
  const [openCreate, setOpenCreate] = useState(false);
  const [createForm, setCreateForm] = useState<UserForm>(initialForm);
  const [createError, setCreateError] = useState("");
  const [submittingCreate, setSubmittingCreate] = useState(false);

  // Estado del modal de edicion.
  const [openEdit, setOpenEdit] = useState(false);
  const [editingUserId, setEditingUserId] = useState("");
  const [editForm, setEditForm] = useState<UserForm>(initialForm);
  const [editError, setEditError] = useState("");
  const [submittingEdit, setSubmittingEdit] = useState(false);

  // Estado del modal de eliminacion.
  const [openDelete, setOpenDelete] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState("");
  const [deletingUserName, setDeletingUserName] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [submittingDelete, setSubmittingDelete] = useState(false);

  // Carga usuarios activos desde el backend con token de sesion.
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = sessionStorage.getItem("token") || "";
      const data = await getUsers(token);
      setUsers(data || []);
    } catch (err: any) {
      setUsers([]);
      setError(err?.response?.data?.message || "No se pudieron cargar los usuarios.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reutiliza la actualizacion de inputs para crear y editar.
  const handleInput =
    (mode: "create" | "edit", field: keyof UserForm) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (mode === "create") {
        setCreateForm((prev) => ({ ...prev, [field]: value }));
      } else {
        setEditForm((prev) => ({ ...prev, [field]: value }));
      }
    };

  const validateCreateForm = (form: UserForm): string => {
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      return "Nombre, email y contraseña son obligatorios.";
    }
    return "";
  };

  const validateEditForm = (form: UserForm): string => {
    if (!form.name.trim() || !form.email.trim()) {
      return "Nombre y email son obligatorios.";
    }
    return "";
  };

  // Flujo de creacion de usuario y recarga de tabla.
  const handleCreateUser = async () => {
    setCreateError("");
    setSuccessMsg("");

    const validationError = validateCreateForm(createForm);
    if (validationError) {
      setCreateError(validationError);
      return;
    }

    try {
      setSubmittingCreate(true);

      const token = sessionStorage.getItem("token") || "";
      await createUser(
        {
          name: createForm.name.trim(),
          email: createForm.email.trim(),
          password: createForm.password,
          role: createForm.role,
        },
        token,
      );

      setOpenCreate(false);
      setCreateForm(initialForm);
      setSuccessMsg("Usuario creado correctamente.");
      await fetchUsers();
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      setCreateError(backendMessage || "No se pudo crear el usuario.");
    } finally {
      setSubmittingCreate(false);
    }
  };

  const openEditModal = (user: User) => {
    const id = user._id || user.id || "";
    if (!id) return;

    setEditError("");
    setSuccessMsg("");
    setEditingUserId(id);
    setEditForm({
      name: user.name || "",
      email: user.email || "",
      password: "",
      role: user.role || "USER",
    });
    setOpenEdit(true);
  };

  // Flujo de edicion con password opcional.
  const handleEditUser = async () => {
    setEditError("");
    setSuccessMsg("");

    if (!editingUserId) {
      setEditError("No se encontró el id del usuario a editar.");
      return;
    }

    const validationError = validateEditForm(editForm);
    if (validationError) {
      setEditError(validationError);
      return;
    }

    try {
      setSubmittingEdit(true);

      const token = sessionStorage.getItem("token") || "";
      await updateUser(
        editingUserId,
        {
          name: editForm.name.trim(),
          email: editForm.email.trim(),
          role: editForm.role,
          ...(editForm.password.trim() ? { password: editForm.password } : {}),
        },
        token,
      );

      setOpenEdit(false);
      setEditingUserId("");
      setEditForm(initialForm);
      setSuccessMsg("Usuario actualizado correctamente.");
      await fetchUsers();
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      setEditError(backendMessage || "No se pudo actualizar el usuario.");
    } finally {
      setSubmittingEdit(false);
    }
  };

  const openDeleteModal = (user: User) => {
    const id = user._id || user.id || "";
    if (!id) return;

    setDeleteError("");
    setSuccessMsg("");
    setDeletingUserId(id);
    setDeletingUserName(user.name || "este usuario");
    setOpenDelete(true);
  };

  // Flujo de eliminacion logica y refresco de listado.
  const handleDeleteUser = async () => {
    setDeleteError("");
    setSuccessMsg("");

    if (!deletingUserId) {
      setDeleteError("No se encontró el id del usuario a eliminar.");
      return;
    }

    try {
      setSubmittingDelete(true);

      const token = sessionStorage.getItem("token") || "";
      await deleteUser(deletingUserId, token);

      setOpenDelete(false);
      setDeletingUserId("");
      setDeletingUserName("");
      setSuccessMsg("Usuario eliminado correctamente.");
      await fetchUsers();
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      setDeleteError(backendMessage || "No se pudo eliminar el usuario.");
    } finally {
      setSubmittingDelete(false);
    }
  };

  return (
    <Layout>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Usuarios
      </Typography>

      <Button
        variant="contained"
        onClick={() => {
          setCreateError("");
          setOpenCreate(true);
        }}
        sx={{ mb: 2 }}
      >
        Nuevo usuario
      </Button>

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
              <TableCell>Nombre</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Rol</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No hay usuarios para mostrar
                </TableCell>
              </TableRow>
            ) : (
              users.map((u) => (
                <TableRow key={u._id || u.id}>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.role}</TableCell>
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
                        onClick={() => openEditModal(u)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="error"
                        onClick={() => openDeleteModal(u)}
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
      </TableContainer>

      <Dialog open={openCreate} onClose={() => setOpenCreate(false)} fullWidth maxWidth="sm">
        <DialogTitle>Nuevo usuario</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1, display: "grid", gap: 2 }}>
            <TextField
              label="Nombre"
              value={createForm.name}
              onChange={handleInput("create", "name")}
              fullWidth
            />
            <TextField
              label="Email"
              type="email"
              value={createForm.email}
              onChange={handleInput("create", "email")}
              fullWidth
            />
            <TextField
              label="Contraseña"
              type="password"
              value={createForm.password}
              onChange={handleInput("create", "password")}
              fullWidth
            />
            <TextField
              label="Rol"
              select
              value={createForm.role}
              onChange={handleInput("create", "role")}
              fullWidth
            >
              <MenuItem value="USER">USER</MenuItem>
              <MenuItem value="ADMIN">ADMIN</MenuItem>
            </TextField>

            {createError && <Alert severity="error">{createError}</Alert>}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreate(false)} disabled={submittingCreate}>
            Cancelar
          </Button>
          <Button onClick={handleCreateUser} variant="contained" disabled={submittingCreate}>
            {submittingCreate ? "Guardando..." : "Guardar"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth maxWidth="sm">
        <DialogTitle>Editar usuario</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1, display: "grid", gap: 2 }}>
            <TextField
              label="Nombre"
              value={editForm.name}
              onChange={handleInput("edit", "name")}
              fullWidth
            />
            <TextField
              label="Email"
              type="email"
              value={editForm.email}
              onChange={handleInput("edit", "email")}
              fullWidth
            />
            <TextField
              label="Nueva contraseña (opcional)"
              type="password"
              value={editForm.password}
              onChange={handleInput("edit", "password")}
              fullWidth
            />
            <TextField
              label="Rol"
              select
              value={editForm.role}
              onChange={handleInput("edit", "role")}
              fullWidth
            >
              <MenuItem value="USER">USER</MenuItem>
              <MenuItem value="ADMIN">ADMIN</MenuItem>
            </TextField>

            {editError && <Alert severity="error">{editError}</Alert>}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)} disabled={submittingEdit}>
            Cancelar
          </Button>
          <Button onClick={handleEditUser} variant="contained" disabled={submittingEdit}>
            {submittingEdit ? "Guardando..." : "Guardar cambios"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openDelete} onClose={() => setOpenDelete(false)} fullWidth maxWidth="xs">
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <Typography sx={{ mt: 1 }}>
            ¿Estás seguro de que deseas eliminar a "{deletingUserName}"?
          </Typography>
          {deleteError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {deleteError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDelete(false)} disabled={submittingDelete}>
            Cancelar
          </Button>
          <Button
            onClick={handleDeleteUser}
            color="error"
            variant="contained"
            disabled={submittingDelete}
          >
            {submittingDelete ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default UsuariosView;