import './Home.css';
import Navbar from '../Navbar/Navbar';

function Home() {
  return (
    <>
      <Navbar />
      <div className="home-hero">
        <div className="home-container">
          <div className="home-text">
            <h1>Welcome to <span className="highlight">KSRM College of Engineering</span></h1>
            <h3>Empowering Innovators, Building Futures</h3>
            <p>
              KSRM College of Engineering is a premier institution providing quality technical education and fostering innovation. 
              Explore a wide range of programs combining theoretical knowledge with practical skills. 
              With state-of-the-art labs, experienced faculty, and a vibrant campus, we nurture students to become competent engineers and responsible global citizens.
            </p>
          </div>
          <div className="home-image">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfSm7Yw-VKbh3F4fu2ts39JgjUV3HpmEO-7w&s" 
              alt="KSRM College Campus"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
