import ResumeCard from '../components/ResumeCard'
import jobs from '../data/jobs'

function Resume() {
  return (
    <div className="p-6" style={{ backgroundColor: "#000000" }}>
      <h2 className="text-3xl bg-pink-200 p-2 m-4 rounded">My Resume</h2>
      {jobs.map(job => (
        <ResumeCard
          key={job.id}
          organization={job.organization}
          jobTitle={job.jobTitle}
          skills={job.skills}
          dates={job.dates}
        />
      ))}
    </div>
  )
}

export default Resume
