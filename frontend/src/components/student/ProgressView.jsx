// src/components/student/ProgressView.jsx
import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { Container, Table, Alert, Spinner } from "react-bootstrap";

function ProgressView() {
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await axiosInstance.get("student/progress/");
        setProgressData(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load progress data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h2 className="mb-4">My Academic Progress</h2>
      {progressData.length === 0 ? (
        <Alert variant="info">No progress data available.</Alert>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Semester</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {progressData.map((entry, index) => (
              <tr key={index}>
                <td>{entry.semester}</td>
                <td>{entry.subject}</td>
                <td>{entry.marks}</td>
                <td>{entry.grade}</td>
                <td>{entry.remarks}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default ProgressView;