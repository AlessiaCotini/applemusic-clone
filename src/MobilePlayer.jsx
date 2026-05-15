import { useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";

const MobilePlayer = ({ song, isPlaying, setIsPlaying }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (song && song.preview && audioRef.current) {
      audioRef.current.load();
      audioRef.current.play();
    }
  }, [song]);
  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.load();
      if (isPlaying) audioRef.current.play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song]);

  useEffect(() => {
    if (!audioRef.current) return;
    isPlaying ? audioRef.current.play() : audioRef.current.pause();
  }, [isPlaying]); //
  return (
    <div className="music-player-mobile d-md-none">
      <audio ref={audioRef} onEnded={() => setIsPlaying(false)}>
        {song && <source src={song.preview} type="audio/mpeg" />}
      </audio>

      <Container fluid className="h-100">
        <Row className="align-items-center h-100 gx-2">
          <Col xs={8} className="d-flex align-items-center">
            <div className="player-img-container bg-secondary rounded overflow-hidden">
              {song ? (
                <img
                  src={song.album.cover_small}
                  alt="cover"
                  className="img-fluid h-100 w-100"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <i className="bi bi-music-note text-light opacity-50"></i>
              )}
            </div>
            <div className="ms-2 text-truncate">
              <div className="small fw-bold text-light text-truncate">
                {song ? song.title : "Scegli un brano"}
              </div>
              <div
                className="text-secondary text-truncate"
                style={{ fontSize: "0.7rem" }}
              >
                {song ? song.artist.name : "Apple Music"}
              </div>
            </div>
          </Col>

          <Col xs={4} className="d-flex justify-content-end align-items-center">
            <i
              className={`bi ${isPlaying ? "bi-pause-fill" : "bi-play-fill"} text-light d-block d-md-none`}
              onClick={() => setIsPlaying(!isPlaying)}
              style={{ fontSize: "2rem", cursor: "pointer" }}
            ></i>
            <i
              className="bi bi-fast-forward-fill text-light opacity-75 ms-3"
              style={{ fontSize: "1.5rem", cursor: "pointer" }}
            ></i>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MobilePlayer;
