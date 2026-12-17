import me1 from '../assets/me1.png';
import me2 from '../assets/me2.png';
function Home() {

  return (
    <div className="p-6" style={{ backgroundColor: "#000000" }}>
      <h1 className="text-white text-3xl bg-pink-200 p-4 m-4 rounded">
        Hello! My name is William Thurber, and this is my portfolio!
      </h1>

      {/* To add your pictures: put them in src/assets, import them at the top
          of this file, and replace each gray box with an <img /> */}
      <div className="flex flex-wrap justify-center gap-4 m-4">
    <img src={me1} alt="me" width={300} />
        <img src={me2} alt="me" width={300} />

      </div>
    </div>
  )
}

export default Home
