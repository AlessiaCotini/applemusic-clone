import { Navbar, Container, Row, Col, Button } from "react-bootstrap";
import MobileMenu from "./MobileMenu";
const NavbarAppleMusic = ({
  onSearch,
  onTyping,
  suggestions,
  onSelectSong,
  currentSong,
  isPlaying,
  setIsPlaying,
}) => {
  return (
    <Navbar className="apple-navbar sticky-top">
      <Container fluid className="px-3">
        <Row className="w-100 align-items-center g-0">
          {/*hamburger*/}
          <Col xs={4} className="d-md-none">
            <MobileMenu
              onSearch={onSearch}
              onTyping={onTyping}
              suggestions={suggestions}
              onSelectSong={onSelectSong}
              currentSong={currentSong}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
            />
          </Col>
          {/*dekstop*/}
          <Col xs={4} md={12} className="d-flex justify-content-center">
            <div className="player-capsule">
              {/*mediapalyer*/}
              <div className="player-controls d-none d-md-flex align-items-center gap-3">
                <i className="bi bi-shuffle" style={{ cursor: "pointer" }}></i>
                <i
                  className="bi bi-skip-start-fill"
                  style={{ cursor: "pointer" }}
                ></i>
                <i
                  className={`bi ${isPlaying ? "bi-pause-fill" : "bi-play-fill"} text-white fs-2`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsPlaying(!isPlaying)}
                ></i>
                <i
                  className="bi bi-skip-end-fill"
                  style={{ cursor: "pointer" }}
                ></i>
                <i className="bi bi-repeat" style={{ cursor: "pointer" }}></i>
              </div>

              {/*logo*/}
              <div className="apple-logo-center p-1 w-50 text-center">
                <img src="/apple (1).svg" alt="Logo" />
              </div>

              {/*vol e button*/}
              <div className="player-tools d-none d-md-flex">
                <div className="d-flex align-items-center me-3">
                  <i className="bi bi-volume-down-fill text-secondary me-2"></i>
                  <input type="range" className="apple-range" />
                </div>
                <Button className="btn-apple-red">Accedi</Button>
              </div>
            </div>
          </Col>

          {/*mobile*/}
          <Col xs={4} className="d-md-none d-flex justify-content-end">
            <span className="text-danger fw-bold">Accedi</span>
          </Col>
        </Row>
      </Container>
    </Navbar>
  );
};

export default NavbarAppleMusic;
