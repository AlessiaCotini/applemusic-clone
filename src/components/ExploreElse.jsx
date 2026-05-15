import { Container, Row, Col } from "react-bootstrap";

const ExploreElse = () => {
  const categories = [
    "Esplora per genere",
    "Worldwide",
    "Video musicali",
    "Decenni",
    "Classifiche",
    "Nuovi artisti",
    "Attività e stati d'animo",
    "Audio spaziale",
    "Hit del passato",
  ];

  return (
    <Container fluid className="p-3 p-md-4 text-light bg-dark">
      <h4 className="fw-bold mb-3">Altro da esplorare</h4>
      <Row className="row-cols-1 row-cols-md-3 g-3">
        {categories.map((category, index) => (
          <Col key={index}>
            <div
              className="d-flex justify-content-between align-items-center p-3 rounded-3 shadow-sm"
              style={{
                backgroundColor: "#2c2c2c",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#3d3d3d")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#2c2c2c")
              }
            >
              <span className="text-danger fw-semibold">{category}</span>
              <span className="text-danger opacity-50">&gt;</span>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ExploreElse;
