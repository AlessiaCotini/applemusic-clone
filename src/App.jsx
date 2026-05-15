import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import SidebarAppleMusic from "./components/SidebarAppleMusic";
import NavbarAppleMusic from "./components/NavbarAppleMusic";
import MainforSong from "./components/MainforSong";
import MainFetch from "./components/MainFetch";
import ExploreElse from "./components/ExploreElse";
import Footer from "./components/Footer";
import MobilePlayer from "./MobilePlayer";
import { useState } from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("the smiths");
  const [currentSong, setCurrentSong] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const [isPlaying, setIsPlaying] = useState(false);
  const handleTyping = async (value) => {
    if (value.length > 2) {
      try {
        const response = await fetch(
          `https://striveschool-api.herokuapp.com/api/deezer/search?q=${value}`,
        );
        const data = await response.json();
        setSuggestions(data.data.slice(0, 5));
      } catch (error) {
        console.error("Errore suggerimenti:", error);
      }
    } else {
      setSuggestions([]);
    }
  };

  return (
    <Container fluid className="p-0 m-0 min-vh-100">
      <Row className="g-0">
        <Col
          md={3}
          lg={2}
          className="d-none d-md-block vh-100 sticky-top border-end border-secondary bg-black"
        >
          <SidebarAppleMusic
            onSearch={setSearchQuery}
            onTyping={handleTyping}
            suggestions={suggestions}
            onSelectSong={(song) => {
              setCurrentSong(song);
              setSuggestions([]);
            }}
            currentSong={currentSong}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        </Col>
        <Col xs={12} md={9} lg={10} className="d-flex flex-column bg-dark">
          <NavbarAppleMusic
            onSearch={setSearchQuery}
            onTyping={handleTyping}
            suggestions={suggestions}
            onSelectSong={(song) => {
              setCurrentSong(song);
              setSuggestions([]);
            }}
            currentSong={currentSong}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
          <MainforSong />
          <MainFetch query={searchQuery} onSongSelect={setCurrentSong} />
          <ExploreElse />
          <div className="d-block d-md-none">
            <MobilePlayer
              song={currentSong}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
            />
          </div>
          <Footer />
        </Col>
      </Row>
    </Container>
  );
}
export default App;
