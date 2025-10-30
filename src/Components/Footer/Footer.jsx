// in src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  // 1. Programmatically create an array of letters ["A", "B", "C", ...]
  const alphabets = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  // 2. CSS for the footer
  const footerStyles = `
    .footer-container {
     
      
      padding: 2rem;
      text-align: center;
      margin-top: 2rem; /* Give some space from the content above */
    }

    .footer-text {
      font-size: 1.1rem;
      font-weight: 500;
      color: #c2c2c2ff;
      margin-bottom: 1rem;
    }

    .alphabet-nav ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px; /* Space between links */
    }

    .alphabet-nav a {
      text-decoration: none;
      color: #FF0000; /* YouTube Red */
      font-weight: bold;
      font-size: 1.1rem;
      padding: 5px;
    }

    .alphabet-nav a:hover {
      text-decoration: underline;
    }
    
    /* This adds the "|" separator */
    .alphabet-nav li:not(:last-child)::after {
      content: '|';
      color: #ccc;
      margin-left: 10px;
    }
  `;

  return (
    <>
      <style>{footerStyles}</style>
      <footer className="footer-container">
        <div className="footer-text">
          Search by first letter:
        </div>
        
        <nav className="alphabet-nav">
          <ul>
            {/* 3. Map over the alphabet array to create a Link for each */}
            {alphabets.map((letter) => (
              <li key={letter}>
                {/* Each link goes to your existing SearchPage route! */}
                <Link to={`/search/${letter}`}>
                  {letter}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </>
  );
}

export default Footer;