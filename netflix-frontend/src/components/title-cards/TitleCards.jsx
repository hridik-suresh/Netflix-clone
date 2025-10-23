import { useRef, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

import "./TitleCards.css";

export function TitleCards({ title, category }) {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0MmM2NTg0Njc4OTRlYjU3NzFlMTRkMWExZWE5NjlhYSIsIm5iZiI6MTc2MTE1OTUxNi4yMzIsInN1YiI6IjY4ZjkyOTVjOWNmMDExNTZiYmI5MDk3YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.5qTacw04cW-0_0KU-udLJU4k3Xa1q5T5CBdkrlF6RUw",
    },
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${
          category ? category : "now_playing"
        }?language=en-US&page=1`,
        options
      )
      .then((response) => {
        setApiData(response.data.results);
      })
      .catch((err) => console.error(err));

    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="titile-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return (
            <Link to={`player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
                alt=""
              />
              <p>{card.original_title}</p>
            </Link >
          );
        })}
      </div>
    </div>
  );
}
