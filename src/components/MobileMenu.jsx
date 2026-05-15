import { useState } from "react";
import { Col } from "react-bootstrap";

const MobileMenu = ({
  onSearch,
  onTyping,
  suggestions,
  onSelectSong,
  currentSong,
  isPlaying,
  setIsPlaying,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="position-relative">
      <Col
        xs={4}
        className="d-md-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <i
          className={`bi ${isMenuOpen ? "bi-x" : "bi-list"} text-danger fs-2`}
          style={{ cursor: "pointer" }}
        ></i>
      </Col>

      {isMenuOpen && (
        <div
          className="mobile-menu-dropdown d-md-none bg-dark p-3 position-absolute start-0 w-100 shadow-lg"
          style={{ zIndex: 1000 }}
        >
          {currentSong && (
            <div className="d-flex align-items-center justify-content-between bg-secondary bg-opacity-10 p-2 rounded mb-3">
              <div className="d-flex align-items-center text-truncate">
                <img
                  src={currentSong.album.cover_small}
                  className="rounded me-2"
                  style={{ width: "35px" }}
                  alt="cover"
                />
                <div className="text-truncate">
                  <div className="small fw-bold text-white text-truncate">
                    {currentSong.title}
                  </div>
                </div>
              </div>
              <i
                className={`bi ${isPlaying ? "bi-pause-fill" : "bi-play-fill"} text-danger fs-3`}
                onClick={() => setIsPlaying(!isPlaying)}
              ></i>
            </div>
          )}

          <div className="mb-3 position-relative">
            <input
              type="text"
              className="form-control bg-secondary border-0 text-white"
              placeholder="Cerca canzone..."
              onChange={(e) => onTyping(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSearch(e.target.value);
                  onTyping("");
                }
              }}
            />
            {suggestions.length > 0 && (
              <div className="search-dropdown shadow-lg">
                {suggestions.map((song) => (
                  <div
                    key={song.id}
                    className="suggestion-item"
                    onClick={() => {
                      onSelectSong(song);
                      setIsMenuOpen(false);
                    }}
                  >
                    <img
                      src={song.album.cover_small}
                      alt="cover"
                      className="rounded me-2"
                      style={{ width: "30px" }}
                    />
                    <div className="text-truncate">
                      <div className="small fw-bold text-white">
                        {song.title}
                      </div>
                      <div
                        className="text-secondary"
                        style={{ fontSize: "0.7rem" }}
                      >
                        {song.artist.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <nav className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center text-danger fw-bold">
              <i className="bi bi-house-fill me-2"></i> Home
            </div>
            <div className="d-flex align-items-center text-light">
              <i className="bi bi-grid-fill me-2 text-danger"></i> Novità
            </div>
            <div className="d-flex align-items-center text-light">
              <i className="bi bi-broadcast me-2 text-danger"></i> Radio
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
