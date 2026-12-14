import { getWeatherData } from '../utils/callAPI';
import { Link, useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import type { Weather } from '../types/weatherAPIType';
import { LoadMainPage } from '../components/LoadMainPage';
import './MainPage.css';

export function MainPage() {
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city');
  const [result, setResult] = useState<Weather | null>(null);
  const [error, setError] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  function toggleDarkMode() {
    setIsDarkMode((value) => !value);
  }

  useEffect(() => {
    if (!city) {
      return;
    }
    getWeatherData(city)
      .then((response) => {
        setResult(response);
        setError("");
      })
      .catch((errorData) => {
        setError(errorData instanceof Error ? errorData.message : "something went wrong.");
      });
  }, [city]);

  if (error) {
    return (
      <>
        <div className='error-text'>
          {error}
        </div>
        <div className='return-link-container'>
          <Link to="/" className='error-return-link'>
            return to home page
          </Link>
        </div>
      </>
    )
  }

  if (!result || !city) {
    return (
      <div className='loading-text'>is loading ...</div>
    );
  }

  return (
    <>
      <button className="dark-mode-button dark-mode-button-js" onClick={toggleDarkMode}>
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>

      <div className="background-image-container">
        <img className="background-image" src={result.current.is_day ? `${import.meta.env.BASE_URL}images/day.jpg` : `${import.meta.env.BASE_URL}images/night.jpg`} alt="Background" />
      </div>

      <div className="main-page-container main-page-container-js">
        <LoadMainPage result={result} city={city} /> 
      </div>
    </>
  )
}


