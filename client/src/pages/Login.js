import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  Paper,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { authActions } from "../Store";
import toast from "react-hot-toast";
import { baseUrl } from "../URL";
import GoogleIcon from "@mui/icons-material/Google"; // Install @mui/icons-material
import logo from "../photos/logo.png";
import { auth, googleProvider } from "../firebaseConfig";
import { signInWithPopup } from "firebase/auth";
const Login = ({ isUserAuthenticated }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [inputs, setInputs] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch(`${baseUrl}/api/v1/user/login`, {
      method: "POST",
      body: JSON.stringify(inputs),
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    if (response.status === 200 || response.status === 201) {
      const data = await response.json();
      localStorage.setItem("userId", data?.user._id);
      dispatch(authActions.login());
      toast.success("Welcome Back!");
      isUserAuthenticated(true);
      navigate("/my-blogs");
    } else {
      toast.error("Invalid email or password");
    }
  };

  // Google Login Function (Firebase base)
  const handleGoogleLogin = async () => {
    try {
      // 1. Google Popup එක ඕපන් වෙනවා
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user; // මෙතන තමයි user ගේ නම, email, photo තියෙන්නේ

      // 2. ඔයාගේ Backend එකට මේ data ටික යවන්න
      const response = await fetch(`${baseUrl}/api/v1/user/google-auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: user.displayName,
          email: user.email,
          profilePic: user.photoURL,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userId", data?.user._id);
        dispatch(authActions.login());
        isUserAuthenticated(true);
        toast.success("Google Login Successful!");
        navigate("/my-blogs");
      }
    } catch (error) {
      console.error(error);
      toast.error("Google login failed!");
    }
  };
  return (
    <Box
      sx={{
        height: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f7fe",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          padding: 4,
          width: "100%",
          maxWidth: 400,
          borderRadius: 4,
          textAlign: "center",
        }}
      >
        <img src={logo} alt="logo" style={{ height: 50, marginBottom: 10 }} />
        <Typography variant="h5" fontWeight="700" gutterBottom>
          Blog App
        </Typography>
        <Typography variant="body2" color="textSecondary" mb={3}>
          Please enter your details to login
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            variant="outlined"
            margin="normal"
            value={inputs.email}
            onChange={handleChange}
            required
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            variant="outlined"
            margin="normal"
            value={inputs.password}
            onChange={handleChange}
            required
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            sx={{
              mt: 2,
              mb: 2,
              py: 1.5,
              borderRadius: 3,
              backgroundColor: "#000",
              "&:hover": { backgroundColor: "#333" },
            }}
          >
            Login
          </Button>
        </form>

        <Divider sx={{ my: 2 }}>OR</Divider>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<GoogleIcon />}
          onClick={handleGoogleLogin}
          sx={{
            py: 1.5,
            borderRadius: 3,
            textTransform: "none",
            borderColor: "#ddd",
            color: "#555",
          }}
        >
          Sign in with Google
        </Button>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Don't have an account?
          <Button
            onClick={() => navigate("/register")}
            sx={{ fontWeight: "bold", textTransform: "none" }}
          >
            Create One
          </Button>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
