import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export const AddContact = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const submitHandler = async (data) => {
    try {
      const res = await axios.post("http://localhost:3000/contact/add", data);
      console.log(res.data);
      alert("✅ Contact added successfully!");
        navigate("/");
      reset();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add contact");
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // background: "linear-gradient(135deg, black, white)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          maxWidth: 480,
          bgcolor: "white",
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          gutterBottom
          color="primary"
        >
          Add New Contact
        </Typography>

        <Box component="form" onSubmit={handleSubmit(submitHandler)} noValidate>
          <Stack spacing={3}>
            <TextField
              label="Full Name"
              variant="outlined"
              {...register("name", { required: true })}
              fullWidth
              required
            />

            <TextField
              label="Email Address"
              variant="outlined"
              {...register("email", { required: true })}
              type="email"
              fullWidth
              required
            />

            <TextField
              label="Phone Number"
              variant="outlined"
              {...register("phone", { required: true })}
              fullWidth
              required
            />

            <Button
              variant="contained"
              type="submit"
              size="large"
              sx={{
                bgcolor: "primary.main",
                "&:hover": { bgcolor: "primary.dark" },
                borderRadius: 2,
              }}
            >
              Submit
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
};
