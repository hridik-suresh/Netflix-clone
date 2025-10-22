import { useRef, useEffect } from "react";
import cards_data from "../../assets/cards/Cards_data";
import "./TitleCards.css";


export function TitleCards() {

    const cardsRef = useRef();
    const handleWheel = (event) => {
        event.preventDefault();
        cardsRef.current.scrollLeft += event.deltaY;

    }

    useEffect(() => {
        cardsRef.current.addEventListener("wheel", handleWheel)
    }, []);

    return (

        <div className="titile-cards">
            <h2>Popular on Netflix</h2>
            <div className="card-list" ref={cardsRef}>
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