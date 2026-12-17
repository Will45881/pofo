import Card from '../components/Card'
import cards from '../data/cards'
import image from '../assets/me1.png';

function About() {
  return (
    <div className="p-6">
      <h2 className="text-3xl bg-orange-200 p-2 m-4 rounded">About Me</h2>

      <div className="flex flex-wrap justify-center items-center gap-6 m-4">
        <img src={image}className="w-48 h-48 rounded-full object-cover" />
        <p className="max-w-md text-left">
          My name is Will. I greatly enjoy writing and editing. I am majoring
          in English and creative writing, with plans to go into the industry. I love
          working on creative projects, hiking, and spending time on my other hobbies.
        </p>
      </div>

      <h2 className="text-3xl bg-pink-200 p-2 m-4 mt-10 rounded">Recommendations</h2>
      {cards.map(card => (
        <Card
          key={card.id}
          title={card.title}
          review={card.review}
          link={card.link}
        />
      ))}
    </div>
  )
}

export default About
