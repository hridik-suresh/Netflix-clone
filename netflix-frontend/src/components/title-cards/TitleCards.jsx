import cards_data from "../../assets/cards/Cards_data";
import "./TitleCards.css";

export function TitleCards() {
    return (
        <div className="titile-cards">
            <h2>Popular on Netflix</h2>
            <div className="card-list">
                {cards_data.map((card, index) => {
                    return (
                        <div className="card" key={index}>
                            <img src={card.image} alt="" />
                            <p>{card.name}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}