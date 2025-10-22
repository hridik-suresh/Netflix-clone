import { useRef, useEffect } from "react";
import cards_data from "../../assets/cards/Cards_data";
import "./TitleCards.css";

export function TitleCards({ title }) {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0MmM2NTg0Njc4OTRlYjU3NzFlMTRkMWExZWE5NjlhYSIsIm5iZiI6MTc2MTE1OTUxNi4yMzIsInN1YiI6IjY4ZjkyOTVjOWNmMDExNTZiYmI5MDk3YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.5qTacw04cW-0_0KU-udLJU4k3Xa1q5T5CBdkrlF6RUw",
    },
  };

  const cardsRef = useRef();
  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      options
    )
      .then((res) => res.json())
      .then((res) => console.log(res))
      .catch((err) => console.error(err));

    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="titile-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {cards_data.map((card, index) => {
          return (
            <div className="card" key={index}>
              <img src={card.image} alt="" />
              <p>{card.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
