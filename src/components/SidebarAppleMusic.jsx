import { Nav, Form } from "react-bootstrap";

const SidebarAppleMusic = ({
  onSearch,
  onTyping,
  suggestions,
  onSelectSong,
  currentSong,
  isPlaying,
  setIsPlaying,
}) => {
  return (
    <div className="sidebar-container p-3 h-100 d-flex flex-column">
      {" "}
      <img
        src="/music.svg"
        alt="Apple Music"
        className="mb-4 ps-2"
        style={{ height: "24px" }}
      />
      <div className="search-box mb-4">
        <div className="position-relative">
          <Form.Control
            type="text"
            placeholder="Cerca un brano"
            className="search-input"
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
                  onClick={() => onSelectSong(song)}
                >
                  <img
                    src={song.album.cover_small}
                    alt="cover"
                    className="rounded me-2"
                    style={{ width: "30px" }}
                  />
                  <div className="text-truncate">
                    <div className="small fw-bold text-white">{song.title}</div>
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
      </div>
      <Nav className="flex-column gap-1">
        <Nav.Link className="nav-apple active">
          <i className="bi bi-house-door-fill"></i> Home
        </Nav.Link>
        <Nav.Link className="nav-apple">
          <i className="bi bi-grid-fill"></i> Novità
        </Nav.Link>
        <Nav.Link className="nav-apple">
          <i className="bi bi-broadcast"></i> Radio
        </Nav.Link>
      </Nav>
      {currentSong && (
        <div className="mt-auto p-2 border-top border-secondary border-opacity-25 pt-3">
          <div className="d-flex align-items-center justify-content-between">
            <div className="text-truncate" style={{ maxWidth: "120px" }}>
              <div className="small fw-bold text-white text-truncate">
                {currentSong.title}
              </div>
              <div
                className="text-secondary text-truncate"
                style={{ fontSize: "0.7rem" }}
              >
                {currentSong.artist.name}
              </div>
            </div>
            <i
              className={`bi ${isPlaying ? "bi-pause-circle-fill" : "bi-play-circle-fill"} text-white fs-3`}
              style={{ cursor: "pointer" }}
              onClick={() => setIsPlaying(!isPlaying)}
            ></i>
          </div>
        </div>
      )}
    </div>
  );
};

export default SidebarAppleMusic;
