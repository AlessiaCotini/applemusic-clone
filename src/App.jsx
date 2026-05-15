import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import SidebarAppleMusic from "./components/SidebarAppleMusic";
import NavbarAppleMusic from "./components/NavbarAppleMusic";
import MainforSong from "./components/MainforSong";
import MainFetch from "./components/MainFetch";
import ExploreElse from "./components/ExploreElse";
import Footer from "./components/Footer";
import MusicPlay from "./MusicPlay";

function App() {
  return (
    <Container fluid className="p-0 m-0 min-vh-100">
      <Row className="g-0">
        {/* sidebar lt sx*/}
        <Col
          md={3}
          lg={2}
          className="d-none d-md-block vh-100 sticky-top border-end border-secondary bg-black"
        >
          <SidebarAppleMusic />
        </Col>
        <Col xs={12} md={9} lg={10} className="d-flex flex-column bg-dark">
          <NavbarAppleMusic />
          <MainforSong />
          <MainFetch />
          <ExploreElse />
          <MusicPlay />
          <Footer />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
