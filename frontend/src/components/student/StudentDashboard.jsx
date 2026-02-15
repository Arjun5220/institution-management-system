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

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [progressCount, setProgressCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        // Get logged-in student's profile
        const profileRes = await axiosInstance.get("student/profile/");
        setStudent(profileRes.data);

        // Get count of progress entries
        const progressRes = await axiosInstance.get(
          "student/progress/count/"
        );
        setProgressCount(progressRes.data.count);
      } catch (err) {
        console.error(err);
        setError("Failed to load student dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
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
      <h2 className="mb-4">
        Welcome, {student?.user?.first_name} {student?.user?.last_name}
      </h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={6}>
          <Card className="text-center shadow-lg rounded-4">
            <Card.Body>
              <Card.Title>Department</Card.Title>
              <Card.Text className="fs-5">
                {student?.department}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="text-center shadow-lg rounded-4">
            <Card.Body>
              <Card.Title>Semester</Card.Title>
              <Card.Text className="fs-5">
                {student?.semester}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="text-center shadow-lg rounded-4">
            <Card.Body>
              <Card.Title>Progress Reports</Card.Title>
              <Card.Text className="display-6">
                {progressCount}
              </Card.Text>
              <Button
                variant="outline-success"
                onClick={() => navigate("/student/progress")}
              >
                View My Progress
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentDashboard;