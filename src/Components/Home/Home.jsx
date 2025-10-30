// We need to import 'useState' for the modal
import React, { useState, useRef } from 'react'; 
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import RecipeOfTheDay from '../RecipeOfTheDay';
// import './home.css' // We can remove this if all styles are below

function Home() {
    const searchValue = useRef(null);
    const navigate = useNavigate();
    
    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleSearch(event) {
        event.preventDefault();
        const toSearch = searchValue.current.value;
        if (toSearch) {
          navigate(`/search/${toSearch}`);
        }
    }

    const homestyle = `
      .search-form {
        display: flex;
        width: 100%;
        max-width: 500px;
        margin: 0 auto;
        gap: 8px;
      }
      .search-input-wrapper {
        position: relative;
        flex-grow: 1; /* Makes the input take up available space */
      }
      .search-input {
        width: 100%;
        padding: 12px 16px 12px 44px; /* Left padding for icon */
        font-size: 1.1rem;
        border: 1px solid #ccc;
        border-radius: 8px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        box-sizing: border-box; /* Important for padding */
      }
      .search-input:focus {
        outline: none;
        border-color: #e53e3e;
        box-shadow: 0 0 0 2px rgba(229, 62, 62, 0.4);
      }
      .search-icon {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        color: #999;
      }
      .search-button {
        padding: 12px 24px;
        font-size: 1.1rem;
        font-weight: 600;
        color: white;
        background-color: #e53e3e;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      }

      /* --- STYLES for "About" button and Modal --- */
      .about-trigger-btn {
        display: block;
        margin: 1.5rem auto 0;
        background: none;
        border: none;
        color: #e7e7e7ff;
        text-decoration: underline;
        cursor: pointer;
        font-size: 0.9rem;
      }
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
      }
      .modal-content {
        background: white;
        padding: 2rem 2.5rem;
        border-radius: 8px;
        width: 100%;
        max-width: 800px;
        max-height: 90vh;
        overflow-y: auto; /* The *modal* scrolls, not the page */
        position: relative;
        z-index: 1001;
      }
      .modal-close-btn {
        position: absolute;
        top: 10px;
        right: 15px;
        background: none;
        border: none;
        font-size: 2.5rem;
        color: #aaa;
        cursor: pointer;
        line-height: 1;
      }

      /* --- Styles for the content *inside* the modal --- */
      .modal-content h2 {
        font-size: 1.75rem;
        border-bottom: 2px solid #e53e3e;
        padding-bottom: 0.5rem;
        margin-top: 0;
        margin-bottom: 1rem;
        color:black;
      }
      .modal-content p {
        font-size: 1.1rem;
        line-height: 1.6;
        color: #555;
      }
      .modal-content .tech-list {
        list-style-type: disc;
        padding-left: 20px;
        color: black;
      }
      .modal-content .tech-list li {
        font-size: 1rem;
        margin-bottom: 0.5rem;
      }
    `;

    return (
        <div style={{ padding: '2rem' }}>
            <style>{homestyle}</style>
            
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-wrapper">
                <FaSearch className="search-icon" /> 
                <input
                  type="text"
                  ref={searchValue}
                  placeholder="Search for a recipe..."
                  className="search-input"
                />
              </div>
              <button type="submit" className="search-button">
                Search
              </button>
            </form>
            <RecipeOfTheDay />
            <button 
              className="about-trigger-btn"
              onClick={() => setIsModalOpen(true)}
            >
              About This Project
            </button>

            {isModalOpen && (
              <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  
                  <button 
                    className="modal-close-btn"
                    onClick={() => setIsModalOpen(false)}
                  >
                    &times; 
                  </button>

                  <h2>About This Project</h2>
                  <p>
                    This Recipe Finder is a dynamic single-page application (SPA) built from scratch with React. It connects to the free MealDB API to allow users to discover, search, and save thousands of recipes. You can search by name, filter by the first letter, or find a random meal, all while saving your favorites to your browser's local storage.
                  </p>
                  
                  <h2 style={{ marginTop: '2rem' }}>Technical Achievements</h2>
                  <ul className="tech-list">
                    <li>
                <strong>Modern React Hooks:</strong> Built entirely with functional components using hooks like `useState`, `useEffect`, `useRef`, `useParams`, and `useNavigate`.
              </li>
              <li>
                <strong>Custom Hook Architecture:</strong> Core logic is abstracted into reusable custom hooks, such as `useSearch()` and `useFavorites()`.
              </li>
              <li>
                <strong>Client-Side Routing:</strong> Implemented a full SPA experience with React Router, including dynamic routes and programmatic navigation.
              </li>
              <li>
                <strong>Persistent State:</strong> User's favorite recipes are saved to `localStorage`.
              </li>
              <li>
                <strong>Asynchronous Data Fetching:</strong> All API calls use modern `async/await` syntax and are managed inside `useEffect`.
              </li>
              <li>
                <strong>Responsive CSS:</strong> All layouts, including the search results grid, are built with modern, responsive CSS.
              </li>
                  </ul>

                </div>
              </div>
            )}
        </div>
    )
}

export default Home;