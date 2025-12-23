import React from 'react';
import './About.css'; // Import the CSS file for styling

const About = () => {
  return (
    <div className="about-container">
      <div className="image-container">
        <img
          src="/doremon.png" // Path to the Doremon image in the public directory
          alt="Doremon"
          className="doremon-image"
        />
      </div>
      <div className="content-container">
        <h1>About Us</h1>
        <p>
          Welcome to our About page! We are dedicated to providing high-quality
          products and services to our customers. Our team is passionate about
          innovation and customer satisfaction.
        </p>
        <p>
          We strive to create a positive impact on the world through our work.
          Learn more about our mission, values, and history on this page.
        </p>
        <h2>Our Mission</h2>
        <p>
          Our mission is to empower individuals and organizations to achieve
          their goals through innovative solutions and exceptional service.
        </p>
        <h2>Our Values</h2>
        <ul>
          <li>Integrity</li>
          <li>Innovation</li>
          <li>Customer Focus</li>
          <li>Teamwork</li>
          <li>Excellence</li>
        </ul>
        <h2>Our History</h2>
        <p>
          Founded in 2023, we have grown from a small startup to a leading
          provider of [mention your product/service]. We are proud of our
          achievements and excited about the future.
        </p>
      </div>
    </div>
  );
};

export default About;