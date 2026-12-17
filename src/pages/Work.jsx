import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects'

function Work() {
  return (
    <div className="p-6">
      <h2 className="text-3xl bg-orange-200 p-2 m-4 rounded">My Work!</h2>
     <p>You may know me as the richest, coolest person you've ever met, but like this creamsickle-colored h2 tag, I was not always so great. I began my journey in East Japan, young, dumb, and profoundly <b>broke.</b> Three years later, as I scanned my keycard and walked into my six-bed and 3-bath penthouse, I looked through the window onto the same sakura tree I had been sleeping under mere years ago. It was blooming, and I was fricking rich. How did I get here? You may ask. Well, it all started with my business, Furnature Freaks & Co. </p>
      {projects.map(project => (
        <ProjectCard
          key={project.id}
          title={project.title}
          images={project.images}
          description={project.description}
          skills={project.skills}
          date={project.date}
          link={project.link}
        />
      ))}
    </div>
  )
}

export default Work
