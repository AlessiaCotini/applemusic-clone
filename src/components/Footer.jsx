import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-secondary py-4 mt-5 border-top border-secondary border-opacity-10">
      <Container fluid className="px-4 px-md-5">
        <div className="d-flex align-items-center mb-3 small">
          <span className="text-light fw-semibold">Italia</span>
          <span className="mx-2 text-muted">|</span>
          <span className="hover-light cursor-pointer">English (UK)</span>
        </div>
        <div className="mb-2 small">
          Copyright © 2024{" "}
          <span className="text-light fw-bold">Apple Inc.</span> Tutti i diritti
          riservati.
        </div>
        <Row>
          <Col xs={12} className="d-flex flex-wrap gap-2 small">
            <span className="hover-light cursor-pointer">
              Condizioni dei servizi internet
            </span>
            <span className="text-muted">|</span>
            <span className="hover-light cursor-pointer">
              Apple Music e privacy
            </span>
            <span className="text-muted">|</span>
            <span className="hover-light cursor-pointer">
              Avviso sui cookie
            </span>
            <span className="text-muted">|</span>
            <span className="hover-light cursor-pointer">Supporto</span>
            <span className="text-muted">|</span>
            <span className="hover-light cursor-pointer">Feedback</span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
