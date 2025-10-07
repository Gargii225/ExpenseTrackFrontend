// src/components/WelcomePage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Card } from "react-bootstrap";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <Container fluid className="py-5 d-flex justify-content-center">
      <Row>
        <Col>
          <Card className="p-4 shadow-lg text-center border-0 rounded">
            <h1 className="mb-3 text-primary">Welcome to Expense Tracker</h1>
            <p className="text-muted fs-5">
              Track and manage your expenses with ease.
            </p>
            <div className="mt-4">
              <Button
                variant="warning"
                size="lg"
                className="me-3 px-4"
                onClick={() => navigate("/add-expense")}
              >
                Add Expense
              </Button>
              <Button
                variant="info"
                size="lg"
                className="px-4"
                onClick={() => navigate("/expenses")}
              >
                View Expenses
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
