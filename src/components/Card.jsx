function Card(props) {
  return (
    <div className="border-2 border-pink-600 bg-black-100 p-4 m-4 rounded-lg shadow-md">
      <h3 className="text-2xl mb-2">{props.title}</h3>
      <p>{props.review}</p>
      <a className="bg-cyan-300 p-2 rounded inline-block mt-4 hover:bg-#7fe7f5-400" href={props.link} target="_blank">Google Maps Link</a>
    </div>
  )
}

export default Card
