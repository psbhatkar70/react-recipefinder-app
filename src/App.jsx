
import './App.css'
import Favorite from './Components/Favourite/Favourite';
import Favourite from './Components/Favourite/Favourite';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import Experiment from './Components/Home/Experiment'
import Home from './Components/Home/Home'
import Mealinfo from './Components/Mealinfo/Mealinfo';
import SearchPage from './Components/SearchPage/SearchPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <>
      {/* <Experiment/> */}


      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search/:toSearch" element={<SearchPage />} />
        <Route path="/meals/:idMeal" element={<Mealinfo />} />
      </Routes> */}
      <BrowserRouter>
        <div className="app-layout">
          <Header />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search/:toSearch" element={<SearchPage />} />
              <Route path="/meals/:idMeal" element={<Mealinfo />} />
              <Route path="/favorites" element={<Favourite />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
