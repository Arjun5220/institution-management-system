import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Button,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [adminName, setAdminName] = useState("");
  const [facultyCount, setFacultyCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          navigate("/login");
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        // Get current user (admin)
        const userRes = await axiosInstance.get("core/me/");
        setAdminName(userRes.data.username);

        // Get counts
        const facultyRes = await axiosInstance.get("admin/faculties/count/");
        const studentRes = await axiosInstance.get("admin/students/count/");

        setFacultyCount(facultyRes.data.count);
        setStudentCount(studentRes.data.count);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data.");
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Welcome, {adminName} (Admin)</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={6}>
          <Card className="text-center shadow-lg rounded-4">
            <Card.Body>
              <Card.Title>Total Faculties</Card.Title>
              <Card.Text className="display-6">{facultyCount}</Card.Text>
              <Button
                variant="outline-primary"
                onClick={() => navigate("/admin/faculties")}
              >
                Manage Faculties
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="text-center shadow-lg rounded-4">
            <Card.Body>
              <Card.Title>Total Students</Card.Title>
              <Card.Text className="display-6">{studentCount}</Card.Text>
              <Button
                variant="outline-success"
                onClick={() => navigate("/admin/students")}
              >
                Manage Students
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;