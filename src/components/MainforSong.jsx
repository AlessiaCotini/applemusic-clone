import { Container, Row, Col } from "react-bootstrap";

const MainforSong = () => {
  return (
    <Container fluid className="p-3 p-md-4 text-light bg-dark min-vh-100">
      <Row>
        <Col xs={12} className="mb-2 px-md-4">
          <h1 className="fw-bold mb-0 fs-2 fs-md-1">Novità</h1>
          <hr className="border-secondary mb-4" />

          <Row className="gx-4">
            <Col xs={6}>
              <p
                className="text-secondary text-uppercase fw-bold mb-1"
                style={{ fontSize: "0.65rem", letterSpacing: "0.8px" }}
              >
                Nuova stazione radio
              </p>
              <h5
                className="fw-small mb-3 lh-sm fs-6 fs-md-5"
                style={{ minHeight: "3rem" }}
              >
                Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill
              </h5>
              <div className="rounded-4 overflow-hidden shadow-lg border border-secondary border-opacity-10">
                <img
                  src="/1a.png"
                  alt="Chill"
                  className="img-fluid w-100"
                  style={{ aspectRatio: "16/9", objectFit: "cover" }}
                />
              </div>
            </Col>
            <Col xs={6}>
              <p
                className="text-secondary text-uppercase fw-bold mb-1"
                style={{ fontSize: "0.65rem", letterSpacing: "0.8px" }}
              >
                Nuova stazione radio
              </p>
              <h5
                className="fw-small mb-3 lh-sm fs-6 fs-md-5"
                style={{ minHeight: "3rem" }}
              >
                Ecco la nuova casa della musica latina
              </h5>
              <div className="rounded-4 overflow-hidden shadow-lg border border-secondary border-opacity-10">
                <img
                  src="/1b.png"
                  alt="Latina"
                  className="img-fluid w-100"
                  style={{ aspectRatio: "16/9", objectFit: "cover" }}
                />
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
      <div className="px-md-4 mb-3">
        <h5 className="fw-bold mb-0 d-flex align-items-center">
          Nuovi episodi radio <span className="ms-2 opacity-50 fs-6">&gt;</span>
        </h5>
      </div>
      <Row className="g-3">
        {[
          { src: "/2a.png", title: "Prologo con Abu..." },
          { src: "/2b.png", title: "The Wanderer" },
          { src: "/2c.png", title: "Michael Bublè & ..." },
        ].map((item, idx) => (
          <Col key={idx} xs={4} md={2}>
            <div className="position-relative">
              <img
                src={item.src}
                alt={item.title}
                className="img-fluid rounded-3 mb-2 shadow-sm"
                style={{ aspectRatio: "1/1", objectFit: "cover" }}
              />
              <div className="small fw-semibold text-truncate">
                {item.title}
              </div>
            </div>
          </Col>
        ))}
        {["/2d.png", "/2e.png", "/2f.png"].map((img, idx) => (
          <Col key={idx} md={2} className="d-none d-md-block">
            <div className="position-relative">
              <img
                src={img}
                alt="Episodio"
                className="img-fluid rounded-3 mb-2 shadow-sm"
                style={{ aspectRatio: "1/1", objectFit: "cover" }}
              />
              <div className="small fw-semibold text-truncate">
                Dettaglio...
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MainforSong;
