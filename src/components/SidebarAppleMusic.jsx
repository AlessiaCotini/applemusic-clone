import { Nav, Form } from "react-bootstrap";

const SidebarAppleMusic = () => {
  return (
    <div className="sidebar-container p-3 h-100">
      <img
        src="/music.svg"
        alt="Apple Music"
        className="mb-4 ps-2"
        style={{ height: "24px" }}
      />

      <div className="search-box mb-4">
        <i className="bi bi-search"></i>
        <Form.Control
          type="text"
          placeholder="Cerca"
          className="search-input"
        />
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
    </div>
  );
};

export default SidebarAppleMusic;
