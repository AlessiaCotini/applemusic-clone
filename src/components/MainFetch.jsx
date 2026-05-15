import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";

const MainFetch = ({ query, onSongSelect }) => {
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSongs = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://striveschool-api.herokuapp.com/api/deezer/search?q=${query}`,
        );
        if (response.ok) {
          const data = await response.json();
          setSongs(data.data.slice(0, 12));
        }
      } catch (error) {
        console.error("Errore nel caricamento:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (query) fetchSongs();
  }, [query]);

  return (
    <Container fluid className="p-4 text-light bg-dark">
      <h4 className="fw-bold mb-3">Risultati per: {query}</h4>
      {isLoading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="danger" />
        </div>
      ) : (
        <Row className="g-3">
          {songs.map((song) => (
            <Col
              key={song.id}
              xs={4}
              md={2}
              onClick={() => onSongSelect(song)}
              style={{ cursor: "pointer" }}
            >
              <div className="position-relative mb-4">
                <img
                  src={song.album.cover_medium}
                  className="img-fluid rounded-3 mb-2 square-img shadow-sm"
                  alt={song.title}
                />
                <div className="small fw-semibold text-truncate">
                  {song.title}
                </div>
                <div className="small text-secondary text-truncate">
                  {song.artist.name}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};
export default MainFetch;
