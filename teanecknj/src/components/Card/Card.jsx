import "./Card.css"

function Card(props) {
  return (
    <>
        <div className="card">
            <div className="card-text">
                <h2>{props.name}</h2>
                <p>{props.location}</p>
                <p>{props.description}</p>
            </div>
            <div className="card-map">
                {props.map}
            </div>
        </div>
        </>
  )
}

export default Card;
