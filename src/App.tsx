import { Routes, Route } from 'react-router';
import { MainPage } from './pages/MainPage';
import { HomePage } from './pages/HomePage';
import './App.css';

function App() {

  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/main' element={<MainPage />} />
    </Routes>
  )
}

export default App
