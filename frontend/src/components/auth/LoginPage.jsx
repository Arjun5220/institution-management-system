import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Card,
} from "react-bootstrap";
import { login, setAuthData } from "../../api/auth";

console.log("AXIOS IS:", axios);

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");

  //   try {
  //     const response = await axios.post("http://localhost:8000/api/token/", {
  //       username: formData.username,
  //       password: formData.password,
  //     });

  //     const { access, refresh } = response.data;

  //     // Save tokens to localStorage
  //     localStorage.setItem("access_token", access);
  //     localStorage.setItem("refresh_token", refresh);

  //     // Get user info (to check role)
  //     const userRes = await axios.get("http://localhost:8000/api/user/me/", {
  //       headers: {
  //         Authorization: `Bearer ${access}`,
  //       },
  //     });

  //     const role = userRes.data.role;

  //     // Navigate to respective dashboard
  //     if (role === "admin") {
  //       navigate("/admin/dashboard");
  //     } else if (role === "faculty") {
  //       navigate("/faculty/dashboard");
  //     } else if (role === "student") {
  //       navigate("/student/dashboard");
  //     } else {
  //       setError("Invalid user role.");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     setError("Invalid username or password.");
  //   }
  // };

const handleSubmit = async (e) => {
  e.preventDefault();
  alert("handleSubmit triggered");

  console.log("Before axios call");

fetch("https://httpbin.org/post", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ test: "hello" }),
})
  .then((res) => res.json())
  .then((data) => console.log("Fetch worked:", data))
  .catch((err) => console.error("Fetch failed:", err));

  setError("");

  console.log("Submitting login:", formData);

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/core/login/",
      {
        username: formData.username,
        password: formData.password,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Login response:", response.data);

    const { access, refresh, user } = response.data;
    console.log("User role is:", user.role);

    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "admin") {
      navigate("/admin/dashboard");
    } else if (user.role === "faculty") {
      navigate("/faculty/dashboard");
    } else if (user.role === "student") {
      navigate("/student/dashboard");
    } else {
      setError("Invalid user role.");
    }
  } catch (err) {
    console.error("Login error:", err.response?.data || err);
    setError("Invalid username or password.");
  }
};

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100 container-fluid m-0">
      <Row className="w-100">
        <Col>
          <Card className="p-4 shadow-lg rounded-4">
            <h2 className="text-center mb-4">Login</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form noValidate onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="username">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Login
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;