import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { end_point } from "../api/apiurl";
import { Container, Row, Col, Card, Spinner, Alert, ListGroup, Image } from "react-bootstrap"
const UserProfile = () => {
    const { username } = useParams();
    const [profile, setProfile] = useState(null);
    const [repos, setRepos] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        setError(null);

        axiosInstance.get(end_point.user(username))
            .then((res) => {
                setProfile(res.data);
                return axiosInstance.get(end_point.repos(username));
            })
            .then((res) => {
                setRepos(res.data);
            })
            .catch((err) => {
                console.error("API Error:", err.response?.data || err.message);
                setError("Failed to load data");
            })
            .finally(() => {
                setLoading(false);
            });
    }, [username]);

    return (
        <div style={{
            backgroundColor: "rgba(29, 104, 226, 0.3)",

            width: "100%",
            display: "flex",
            flexDirection: "column",
        }}>
            <Container className="my-5" style={{ maxWidth: "500px" }}>
                <h1 className="text-center mb-4">Profile: {username}</h1>

                {loading && (
                    <div className="text-center">
                        <Spinner animation="border" />
                        <p>Loading...</p>
                    </div>
                )}

                {error && <Alert variant="danger">{error}</Alert>}

                {profile && (
                    <Card className="mb-4 mx-auto" style={{ maxWidth: '600px' }}>
                        <Card.Body>
                            <Row>
                                <Col xs={4} className="text-center">
                                    <Image src={profile.avatar_url} roundedCircle fluid />
                                </Col>
                                <Col>
                                    <h5>{profile.name || profile.login}</h5>
                                    <p>{profile.bio}</p>
                                    <p>{profile.followers} followers • {profile.following} following</p>
                                    <p>Public Repos: {profile.public_repos}</p>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                )}

                {repos.length > 0 && (
                    <div className="mx-auto" style={{ maxWidth: '800px' }}>
                        <h4 className="mb-3">Repositories</h4>
                        <ListGroup>
                            {repos.map((repo) => (
                                <ListGroup.Item key={repo.id}>
                                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                                        <strong>{repo.name}</strong>
                                    </a>
                                    <div className="text-muted">
                                        ⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}
                                    </div>
                                    <p>{repo.description}</p>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </div>
                )}
            </Container>
        </div>
    );
}
export default UserProfile;