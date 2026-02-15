import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  Container,
  Table,
  Card,
  Alert,
  Spinner,
  Button,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const MyStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axiosInstance.get("faculty/students/");
        setStudents(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load your students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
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
      <Card className="p-4 shadow-sm rounded-4">
        <h3 className="mb-3">My Assigned Students</h3>

        {error && <Alert variant="danger">{error}</Alert>}

        {students.length === 0 ? (
          <Alert variant="info">No students assigned yet.</Alert>
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Username</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.user.username}</td>
                  <td>
                    {student.user.first_name} {student.user.last_name}
                  </td>
                  <td>{student.user.email}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => navigate(`/faculty/review/${student.id}`)}
                    >
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </Container>
  );
};

export default MyStudents;