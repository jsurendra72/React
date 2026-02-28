import './About.css';
import Navbar from '../Navbar/Navbar';

function About() {
  return (
    <>
    <Navbar/>
      <div className="about-hero">
        <h2>About <span className="highlight">KSRM College of Engineering</span></h2>
        <p className="tagline">Empowering Innovators, Building Futures</p>
      </div>

      <div className="about-container">
        <div className="about-card">
          <h3>Quality Education & Innovation</h3>
          <p>
            KSRM College of Engineering is a leading institution committed to excellence in technical education and research. 
            Established with a vision to foster innovation and holistic development, the college offers a wide range of undergraduate and postgraduate programs in engineering and technology.
          </p>
        </div>

        <div className="about-card">
          <h3>Hands-on Learning & Industry Exposure</h3>
          <p>
            With state-of-the-art laboratories, modern classrooms, and experienced faculty, KSRM provides students with hands-on learning and exposure to industry practices. 
            The college emphasizes academic rigor, research, and extracurricular development, preparing students to become competent engineers, innovators, and responsible global citizens.
          </p>
        </div>

        <div className="about-card">
          <h3>Holistic Development & Collaboration</h3>
          <p>
            Beyond academics, KSRM promotes holistic development through sports, cultural activities, technical fests, and entrepreneurship programs. 
            The college actively collaborates with industries, research organizations, and global institutions, giving students exposure to the latest technologies and trends.
          </p>
        </div>

        <div className="about-card">
          <h3>Research, Ethics & Innovation</h3>
          <p>
            With a commitment to research, innovation, and ethical values, KSRM College of Engineering shapes students into competent engineers, innovators, and responsible global citizens ready to contribute to the world’s technological advancement.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
