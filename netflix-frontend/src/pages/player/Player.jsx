
import "./Player.css"
import back_arrow_icon from "../../assets/back_arrow_icon.png"

export function Player() {
    return (
      <div className="player">
        <img src={back_arrow_icon} alt="" />
        <iframe
          width="90%"
          height="90%"
          src="https://www.youtube.com/embed/zACGLjd9JNY?start=90"
          title="trailer"
          style={{ border: "none" }}
          allowFullScreen
        ></iframe>
        <div className="player-info">
          <p>Published Date</p>
          <p>Name</p>
          <p>Type</p>
        </div>
      </div>
    );
}