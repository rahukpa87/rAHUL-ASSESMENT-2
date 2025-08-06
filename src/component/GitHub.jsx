import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";
const GitHub = () => {
    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username) {
            navigate(`/user/${username}`);
        }
    };

    return (
        <div style={{
            backgroundColor: "rgba(29, 104, 226, 0.3)",
            minHeight: "100vh",
            width: "100%",
            display: "flex",
            flexDirection: "column",
        }}>
            <Container className="my-5" style={{ maxWidth: "500px" }}>
                <h1 className="text-center mb-4">GitHub Profile Viewer</h1>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Enter GitHub Username</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. torvalds"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100">
                        View Profile
                    </Button>
                </Form>
            </Container>
        </div>
    );
}
export default GitHub;