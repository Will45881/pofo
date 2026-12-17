function ProjectCard(props) {
  return (
    <div className="border-2 border-pink-600 p-4 m-4 rounded-lg shadow-md">
      <h3 className="bg-pink-300 p-2 rounded text-2xl">{props.title}</h3>

      <div className="flex flex-wrap justify-center gap-3 m-3">
        {props.images.map(image => (
          <img key={image} className="w-72 border rounded shadow-md object-contain" src={image} alt={props.title} />
        ))}
      </div>

      <p className="m-2">{props.description}</p>
      <p className="bg-sky-200 p-3 m-2 rounded"><b>Skills demonstrated:</b> {props.skills}</p>
      <p className="border p-2 m-2">Created: {props.date}</p>

      <a className="bg-pink-300 p-2 rounded inline-block mt-2 hover:bg-pink-400" href={props.link} target="_blank">Project Link</a>
    </div>
  )
}

export default ProjectCard
