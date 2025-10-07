import React, { useState, useEffect } from "react";
import { Form, Button, Container, Row, Col, Card, Alert } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("info");
  const [validated, setValidated] = useState(false);

  const navigate = useNavigate();

  // Fetch suggestions when email input changes
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (email.trim().length === 0) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await axios.get(
          `http://localhost:8080/api/users/suggest?query=${encodeURIComponent(email)}`
        );
        setSuggestions(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300); // debounce API calls
    return () => clearTimeout(debounceTimer);
  }, [email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setMessage("");

    try {
      await axios.post("http://localhost:8080/login", { email, password });

      // Save logged-in user email
      localStorage.setItem("userEmail", email);

      setMessage("Login Successful");
      setVariant("success");

      setTimeout(() => navigate("/welcome"), 1000);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setMessage("Invalid Credentials");
        setVariant("danger");
      } else {
        setMessage("Error logging in. Please try again.");
        setVariant("warning");
      }
    }
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: "linear-gradient(135deg, #FFFFFF, #E0E0E0)" }}
    >
      <Row className="justify-content-md-center w-100">
        <Col md={4}>
          <Card className="shadow-lg border-0 p-4 rounded-4">
            <Card.Body>
              <h3 className="text-center mb-3 fw-bold text-primary">Login</h3>
              <p className="text-muted text-center">Please sign in to continue</p>

              {message && (
                <Alert variant={variant} className="text-center py-2">
                  {message}
                </Alert>
              )}

              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                {/* Email */}
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label className="fw-semibold">Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="p-3 shadow-sm"
                    autoComplete="off"
                  />

                  {/* Suggestions dropdown */}
                  {suggestions.length > 0 && (
                    <ul
                      className="list-group position-absolute w-100"
                      style={{ zIndex: 1000 }}
                    >
                      {suggestions.map((s, i) => (
                        <li
                          key={i}
                          className="list-group-item list-group-item-action"
                          onClick={() => {
                            setEmail(s);
                            setSuggestions([]);
                          }}
                          style={{ cursor: "pointer" }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Form.Control.Feedback type="invalid">
                    Please enter a valid email address.
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Password */}
                <Form.Group className="mb-4" controlId="formBasicPassword">
                  <Form.Label className="fw-semibold">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="p-3 shadow-sm"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please enter your password.
                  </Form.Control.Feedback>
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 py-2 fw-bold shadow-sm"
                  style={{ borderRadius: "10px", fontSize: "1.1rem" }}
                >
                  Login
                </Button>
              </Form>

              <div className="text-center mt-3">
                <span className="text-muted">New user? </span>
                <a href="/register" className="fw-semibold text-primary">
                  Register here
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
