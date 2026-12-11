import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { KeyboardEvent, ChangeEvent } from "react";
import './HomePage.css';

export function HomePage() {
  const [inputText, setInputText] = useState('');
  const [error, setError] = useState<{ message: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!error) return;
    const id = setTimeout(() => { setError(null) }, 3000);
    return () => clearTimeout(id);
  }, [error]);

  function saveInputText(event: ChangeEvent<HTMLInputElement>) {
    setInputText(event.target.value);
  }

  function goToDailyPage() {
    const city = inputText.trim();

    if (!city) {
      setError({ message: "Please enter the city name." });
      return;
    }

    navigate(`/main?city=${encodeURIComponent(city)}`)
  }

  function keydownSearch(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      goToDailyPage();
    }
  }

  return (
    <>
      <div className="background">
        <video autoPlay muted loop playsInline className="background-video">
          <source src="/videos/4K_22.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="main main-js">
        {error && <div className="input-error-text">{error.message}</div>}

        <div className="text-box">
          <p className="search-text">Search The City Name</p>
        </div>

        <div className="search-box">
          <button className="search-button search-button-js" onClick={goToDailyPage}>
            <img className="search-icon" src="src/assets/icons/find-icon.svg" />
          </button>
          <input className="search-input search-input-js" type="text" placeholder="Search City Name" value={inputText} onChange={saveInputText} onKeyDown={keydownSearch} />
        </div>
      </div>
    </>
  )
}