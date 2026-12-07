import d from '../assets/d.jpg';

function Card () {
const title = "About me";
const description = "This is a card about me. Cool little me. The coolest of all me's to ever me.";
const emoji = "🃏";
return (

<div className="card">
    <span style={{ fontSize: "48px" }}>{emoji}</span>
    <h3>{title}</h3>
    <p>{description}</p>
    <p> This is a picture of me letting loose!</p>
    <img
      src={d}
      className="card-image"
      alt="Me letting loose"
    />
</div>  
);

}
export default Card;