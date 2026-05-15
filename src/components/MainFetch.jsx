import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";

const MainFetch = () => {
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const link =
    "https://striveschool-api.herokuapp.com/api/deezer/search?q=blink182";

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await fetch(link);
        if (response.ok) {
          const data = await response.json();
          setSongs(data.data.slice(0, 12));
        } else {
          console.error("Errore nel recupero dati");
        }
      } catch (error) {
        console.error("Errore di rete:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSongs();
  }, []);

  return (
    <Container fluid className="p-4 text-light bg-dark">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold mb-0">Nuove uscite &gt;</h4>
      </div>

      {isLoading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="danger" />
        </div>
      ) : (
        <Row className="g-3">
          {songs.map((song, index) => (
            <Col
              key={song.id}
              xs={4}
              md={2}
              className={index >= 3 && index < 6 ? "d-none d-md-block" : ""}
            >
              <div className="position-relative mb-4">
                <img
                  src={song.album.cover_medium}
                  alt={song.title}
                  className="img-fluid rounded-3 mb-2 shadow-sm square-img"
                />
                <div className="small fw-semibold text-truncate">
                  {song.title}
                </div>
                <div className="small text-secondary text-truncate">
                  {song.artist.name}
                </div>
                {song.explicit_lyrics && (
                  <span
                    className="badge bg-secondary position-absolute bottom-0 end-0 m-1"
                    style={{ fontSize: "0.5rem" }}
                  >
                    E
                  </span>
                )}
              </div>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default MainFetch;
