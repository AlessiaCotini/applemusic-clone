import { Row, Col } from "react-bootstrap";
import { MusicNote } from "react-bootstrap-icons";

const MusicPlay = ({ currentSong }) => {
  return (
    <div className="fixed-bottom bg-dark border-top border-secondary py-2 px-4">
      <Row className="align-items-center">
        <Col xs={4} className="d-flex align-items-center">
          <div
            className="rounded-2 overflow-hidden shadow-sm"
            style={{ width: "45px", height: "45px" }}
          >
            {currentSong ? (
              <img
                src={currentSong.album.cover_small}
                alt="cover"
                className="img-fluid"
              />
            ) : (
              <div className="bg-secondary h-100 d-flex align-items-center justify-content-center">
                <MusicNote className="text-light opacity-50" />
              </div>
            )}
          </div>

          <div className="ms-3 text-truncate">
            <div className="small fw-bold text-light">
              {currentSong ? currentSong.title : "Nessun brano"}
            </div>
            <div className="text-secondary" style={{ fontSize: "0.75rem" }}>
              {currentSong ? currentSong.artist.name : "Seleziona una canzone"}
            </div>
          </div>
        </Col>

        <Col
          xs={4}
          className="d-flex justify-content-center align-items-center gap-4"
        >
          <PlayFill className="text-light" size={32} />
          <SkipEndFill className="text-light opacity-75" size={26} />
        </Col>

        <Col xs={4}>{/* Spazio per volume */}</Col>
      </Row>
    </div>
  );
};
export default MusicPlay;
