import d from '../assets/d.jpg';

function Card () {
const title = "My interests";
const description = "This is about my interests. I have a lot of interests, but these are the ones that I am most passionate about."
const emoji = "🃏";
return (

<div className="card">
    <span style={{ fontSize: "48px" }}>{emoji}</span>
    <h3>{title}</h3>
    <p>{description}</p>
    <p> My main interest is dANnNYNY</p>
    <img
      src={d}
      className="card-image"
      alt="Me letting loose"
    />
</div>  
);

}
export default Card;