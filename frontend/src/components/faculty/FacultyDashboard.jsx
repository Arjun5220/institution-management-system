import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  Container,
  Card,
  Row,
  Col,
  Spinner,
  Alert,
  Button,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const FacultyDashboard = () => {
  const [facultyName, setFacultyName] = useState("");
  const [studentCount, setStudentCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get faculty user info
        const userRes = await axiosInstance.get("core/me/");
        setFacultyName(userRes.data.username);

        // Get assigned student count
        const studentRes = await axiosInstance.get(
          "faculty/students/count/"
        );

        setStudentCount(studentRes.data.count);
      } catch (err) {
        console.error(err);
        setError("Failed to load faculty dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Welcome, {facultyName} (Faculty)</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={6}>
          <Card className="text-center shadow-lg rounded-4">
            <Card.Body>
              <Card.Title>Assigned Students</Card.Title>
              <Card.Text className="display-6">{studentCount}</Card.Text>
              <Button
                variant="outline-primary"
                onClick={() => navigate("/faculty/my-students")}
              >
                View My Students
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default FacultyDashboard;