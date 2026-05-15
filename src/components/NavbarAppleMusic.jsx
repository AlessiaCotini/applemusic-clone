import { Navbar } from "react-bootstrap";
import { Container, Row, Col } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
const NavbarAppleMusic = function () {
  return (
    <>
      <Navbar className="bg-black text-secondary navbar">
        <Container fluid>
          <Row className="w-100 align-items-center">
            <Col xs={3} className="d-flex justify-content-start">
              <Navbar.Brand to="/" className="navbar-brand m-0">
                <i className="bi bi-spotify text-white icon"></i>
              </Navbar.Brand>
            </Col>

            <Col
              xs={6}
              className="d-flex  justify-content-center align-items-center"
            >
              <InputGroup className="inputnavbar">
                <InputGroup.Text>
                  <i className="bi bi-search text-white"></i>
                </InputGroup.Text>
                <Form.Control aria-label="Search" />
                <InputGroup.Text>
                  <i className="bi bi-archive-fill text-white"></i>
                </InputGroup.Text>
              </InputGroup>
            </Col>
            <Col xs={3} className="align-items-center">
              <div className="d-flex justify-content-end align-items-center">
                <i className="bi bi-bell text-secondary lasticon mx-1 d-flex align-items-center"></i>
                <i className="bi bi-people text-secondary lasticon mx-1  d-flex align-items-center"></i>
                <div className="profile-container">
                  <p className="profilenavbar">A</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Navbar>
    </>
  );
};
export default NavbarAppleMusic;
