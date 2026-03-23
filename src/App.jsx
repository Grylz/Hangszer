import { BrowserRouter as Router, NavLink, Routes, Route } from "react-router-dom";
import { HangszerListPage } from "./HangszerListPage";
import { HangszerSinglePage } from "./HangszerSinglePage";
import { HangszerCreatePage } from "./HangszerCreatePage";
import './App.css';

export const App=()=> {
  return (
    <Router>
      <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink to={'/'} className={({isActive}) => "nav-link" + (isActive ? "active" : "")}>
                <span className="nav-link"> Hangszerek </span>
              </NavLink>
              </li>
              <li className="nav-item">
              <NavLink to={'/new-hangszer'} className={({isActive}) => "nav-link" + (isActive ? "active" : "")}>
                <span className="nav-link"> Új hangszer </span>
              </NavLink>
              </li>
          </ul>
        </div>
      </nav>
      <Routes>
        <Route path="/" exact element={<HangszerListPage />} />
        <Route path="/hangszer/:hangszerId" exact element={<HangszerSinglePage />} />
        <Route path="/new-hangszer" exact element={<HangszerCreatePage />} />
      </Routes>
    </Router>
  );
}
