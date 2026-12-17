function ResumeCard(props) {
  return (
    <div className="border-2 border-white-600 p-4 m-4 rounded-lg shadow-md text-left">
      <h3 className="bg-pink-300 p-2 rounded text-2xl text-center">{props.organization}</h3>
      <p className="m-2" style={{color: 'white'}}><b>Job Title:</b> {props.jobTitle}</p>
      <p className="m-2" style={{color: 'white'}}><b>Skills demonstrated:</b> {props.skills}</p>
      <p className="m-2" style={{color: 'white'}}><b>Dates:</b> {props.dates}</p>
    </div>
  )
}

export default ResumeCard
