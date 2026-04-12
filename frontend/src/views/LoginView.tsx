import React from "react";
import { useForm } from "react-hook-form";
import {
  Alert,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";

type LoginFormInputs = {
  email: string;
  password: string;
};

const LoginView: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();
  const navigate = useNavigate();
  const [loginError, setLoginError] = React.useState("");

  // Autentica al usuario y guarda la sesion solo para esta pestaña.
  const onSubmit = async (data: LoginFormInputs) => {
    try {
      setLoginError("");
      const result = await login(data.email, data.password);

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      sessionStorage.setItem("token", result.token);
      sessionStorage.setItem("user", JSON.stringify(result.user));

      navigate("/dashboard");
    } catch {
      setLoginError("Credenciales incorrectas. Verifica email y contraseña.");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        px: 2,
        py: 3,
        background:
          "radial-gradient(circle at 15% 20%, #dbe9ff 0%, #eef4ff 38%, #f7f9fc 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          width: "100%",
          maxWidth: 430,
          borderRadius: 3,
          border: "1px solid #d7e4f8",
          boxShadow: "0 14px 36px rgba(47, 111, 179, 0.16)",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "center", mb: 1.5 }}>
          <Box
            component="img"
            src="/favicon.svg"
            alt="Logo Dashboard Inventario"
            sx={{ width: { xs: 42, sm: 48 }, height: { xs: 42, sm: 48 } }}
          />
        </Box>
        <Typography
          variant="h5"
          sx={{ mb: 0.5, fontWeight: 700, color: "#1e3a66" }}
          align="center"
        >
          Bienvenido
        </Typography>
        <Typography variant="body2" sx={{ mb: 2.5, color: "#4f6180" }} align="center">
          Inicia sesión para acceder al dashboard de inventario
        </Typography>

        {loginError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {loginError}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            autoComplete="email"
            {...register("email", { required: "El email es obligatorio" })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            label="Contraseña"
            type="password"
            fullWidth
            margin="normal"
            autoComplete="current-password"
            {...register("password", {
              required: "La contraseña es obligatoria",
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={isSubmitting}
            sx={{
              mt: 2,
              py: 1.2,
              fontWeight: 700,
              borderRadius: 2,
              textTransform: "none",
              backgroundColor: "#2f6fb3",
              "&:hover": {
                backgroundColor: "#255b96",
              },
            }}
          >
            {isSubmitting ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default LoginView;
