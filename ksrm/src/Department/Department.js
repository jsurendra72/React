import './Department.css';
import Navbar from '../Navbar/Navbar';

function Department() {
  const departments = [
    {

      name: "Computer Science & IT",
      desc: `The Computer Science & IT department at KSRM College of Engineering focuses on cutting-edge technology and innovation.
      It offers programs in software development, data science, artificial intelligence, and networking.
      Students gain hands-on experience through advanced labs, projects, and industry collaborations.
      The department emphasizes problem-solving, coding skills, and modern computing techniques.
      Graduates are prepared to excel in IT, software, and technology-driven careers globally.`,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL9M9ra5dobm6HvD2XtdrAZLJPDKi1latJMg&s"
    },
    {
      name: "Computer & Data Structures",
      desc: `The Computer & Data Structures course focuses on the fundamentals of organizing and managing data efficiently.
      Students learn about arrays, linked lists, stacks, queues, trees, and graphs.
      It emphasizes problem-solving, algorithm design, and computational thinking.
      Hands-on coding exercises help in understanding data manipulation and optimization.
      This foundation prepares students for advanced programming, software development, and technical careers.`,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO5C36Zy78RRQiXYmzd7Wrr7pxX5VodUGSSA&s"
    },
    {
      name: "Electronics & Communication Engineering (ECE)",
      desc: `The Electronics & Communication Engineering (ECE) department focuses on designing and developing electronic systems and communication technologies.
      Students learn about circuits, microprocessors, signal processing, and wireless communication.
      The program emphasizes hands-on experimentation, innovation, and practical problem-solving.
      Advanced labs and projects provide experience in modern electronic and communication devices.
      Graduates are prepared for careers in electronics, telecommunications, embedded systems, and research.`,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqd4pv3bckg08lwXIPjBirVz4XpvbkqQxfPQ&s"
    },
    {
      name: "Electrical & Electronics Engineering (EEE)",
      desc: `The Electrical & Electronics Engineering (EEE) department focuses on the study, design, and application of electrical systems and electronic devices.
      Students learn about power generation, transmission, control systems, and circuit design.
      The program emphasizes hands-on experiments, practical knowledge, and problem-solving skills.
      Laboratories and projects provide exposure to modern electrical and electronics technologies.
      Graduates are prepared for careers in power systems, electronics, automation, and renewable energy sectors.`,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAhyo535CiEMDtcYI8b1ceOYgWCtLt0ALyWQ&s"
    },
    {
      name: "Mechanical Engineering (ME)",
      desc: `The Mechanical Engineering (ME) department focuses on the design, analysis, and manufacturing of mechanical systems.
      Students learn about thermodynamics, fluid mechanics, robotics, and material science.
      The program emphasizes practical skills through workshops, labs, and hands-on projects.
      It fosters innovation in machinery, automation, and sustainable engineering solutions.
      Graduates are prepared for careers in manufacturing, automotive, aerospace, and industrial sectors.`,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdKfZ9y0cgWfTJTuQH9oniYG2JcxbzzOsACQ&s"
    },
    {
      name: "Civil Engineering (CE)",
      desc: `The Civil Engineering (CE) department focuses on the planning, design, construction, and maintenance of infrastructure.
      Students learn about structural engineering, transportation, geotechnical engineering, and environmental systems.
      The program emphasizes practical skills through labs, workshops, and real-world projects.
      It nurtures innovation in sustainable construction and urban development.
      Graduates are prepared for careers in construction, infrastructure development, project management, and consultancy.`,
      img: "https://civilideas374921463.wordpress.com/wp-content/uploads/2021/09/3faf92b0ec8e7803f92e24068d04734e.jpg?w=1200"
    }
  ];

  return (
    <>
    <Navbar/>
      <h2 className="dept-title">Our Departments</h2>
      <div className="dept-container">
        {departments.map((dept, index) => (
          <div className="dept-card" key={index}>
            <img src={dept.img} alt={dept.name} className="dept-img"/>
            <h3>{dept.name}</h3>
            <p>{dept.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Department;
