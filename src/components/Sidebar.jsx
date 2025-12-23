import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css'; // Import the CSS file for styling

const Sidebar = () => {
  return (
    <div className="sidebar">
      <nav>
        <ul>
          <li>
            <NavLink to="/" className="nav-link" activeClassName="active">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="nav-link" activeClassName="active">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="nav-link" activeClassName="active">
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/image" className="nav-link" activeClassName="active">
              Image Component (Button 4)
            </NavLink>
          </li>
          <li>
            <NavLink to="/another" className="nav-link" activeClassName="active">
              Another Page
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;