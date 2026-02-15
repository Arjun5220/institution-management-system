import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  Container,
  Table,
  Button,
  Spinner,
  Alert,
  Card,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axiosInstance.get("admin/students/");
        setStudents(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm rounded-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Student List</h3>
          <Button
            variant="success"
            onClick={() => navigate("/admin/add-student")}
          >
            + Add Student
          </Button>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Username</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Semester</th>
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
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
};

export default StudentList;