import { useEffect, useState } from "react";
import axios from "axios";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useParams, useNavigate } from "react-router";

export function Player() {
    
    const { id } = useParams();
    let navigate = useNavigate();
    const [apiData, setApiData] = useState({
      name: "",
      key: "",
        published_at: "",
      type: ""
    });

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0MmM2NTg0Njc4OTRlYjU3NzFlMTRkMWExZWE5NjlhYSIsIm5iZiI6MTc2MTE1OTUxNi4yMzIsInN1YiI6IjY4ZjkyOTVjOWNmMDExNTZiYmI5MDk3YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.5qTacw04cW-0_0KU-udLJU4k3Xa1q5T5CBdkrlF6RUw",
    },
  };

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
        options
      )
      .then((response) => {
        if (response.data.results && response.data.results.length > 0) {
          setApiData(response.data.results[0]);
        } else {
          console.log("No videos found");
          // Handle empty results appropriately
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="" onClick={() => navigate("/")} />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="trailer"
        style={{ border: "none" }}
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>
          {apiData.published_at ? apiData.published_at.slice(0, 10) : "N/A"}
        </p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
}
