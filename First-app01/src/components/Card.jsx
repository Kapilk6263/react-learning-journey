import "./Card.css"

const Card = (props) => {
  return (
    <div className="card">
        <img src={props.img} width={300}  height={230} style={{border:"2px solid" }} alt="img not showing " />
      <h1>{props.tittle} </h1>
      <p>{props.description}</p>

    </div>
  )
}

export default Card
