import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1e3a8a" // deep blue
    },
    secondary: {
      main: "#0f172a" // darker slate
    },
    background: {
      default: "#f1f5f9",
      paper: "#ffffff"
    }
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            transition: "0.25s ease",
            "& fieldset": {
              borderColor: "#64748b"
            },
            "&:hover fieldset": {
              borderColor: "#1e3a8a"
            },
            "&.Mui-focused fieldset": {
              borderColor: "#1e3a8a",
              boxShadow: "0 0 6px rgba(30, 58, 138, 0.5)"
            }
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: "bold",
          borderRadius: "8px",
          padding: "10px",
          transition: "0.25s ease",
          "&:hover": {
            transform: "scale(1.03)"
          }
        }
      }
    }
  }
});

export default theme;
