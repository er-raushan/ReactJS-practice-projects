import "./App.css";
import Card from "./Components/Card";

function App() {


const employees = [
  {
    id: 1,
    companyLogo: "https://cdn.simpleicons.org/google",
    username: "@google",
    employeeName: "Sundar Pichai",
    description: "Working on innovative technology and AI solutions at Google."
  },
  {
    id: 2,
    companyLogo: "https://cdn.simpleicons.org/microsoft",
    username: "@microsoft",
    employeeName: "Satya Nadella",
    description: "Leading cloud computing and software innovation."
  },
  {
    id: 3,
    companyLogo: "https://cdn.simpleicons.org/apple",
    username: "@apple",
    employeeName: "Tim Cook",
    description: "Focused on creating premium products and user experiences."
  },
  {
    id: 4,
    companyLogo: "https://cdn.simpleicons.org/amazon",
    username: "@amazon",
    employeeName: "Alex Johnson",
    description: "Building scalable e-commerce and cloud infrastructure."
  },
  {
    id: 5,
    companyLogo: "https://cdn.simpleicons.org/meta",
    username: "@meta",
    employeeName: "Mark Zuckerberg",
    description: "Exploring social technology and virtual experiences."
  },
  {
    id: 6,
    companyLogo: "https://cdn.simpleicons.org/netflix",
    username: "@netflix",
    employeeName: "Emily Carter",
    description: "Creating engaging digital entertainment experiences."
  },
  {
    id: 7,
    companyLogo: "https://cdn.simpleicons.org/tesla",
    username: "@tesla",
    employeeName: "David Miller",
    description: "Working on electric vehicles and sustainable energy."
  },
  {
    id: 8,
    companyLogo: "https://cdn.simpleicons.org/spotify",
    username: "@spotify",
    employeeName: "Sophia Wilson",
    description: "Improving music streaming and personalized recommendations."
  },
  {
    id: 9,
    companyLogo: "https://cdn.simpleicons.org/adobe",
    username: "@adobe",
    employeeName: "James Anderson",
    description: "Developing creative tools for designers and professionals."
  },
  {
    id: 10,
    companyLogo: "https://cdn.simpleicons.org/ibm",
    username: "@ibm",
    employeeName: "Olivia Brown",
    description: "Working with enterprise technology and artificial intelligence."
  },
  {
    id: 11,
    companyLogo: "https://cdn.simpleicons.org/nvidia",
    username: "@nvidia",
    employeeName: "Michael Scott",
    description: "Developing advanced GPU and AI computing technologies."
  },
  {
    id: 12,
    companyLogo: "https://cdn.simpleicons.org/samsung",
    username: "@samsung",
    employeeName: "Emma Davis",
    description: "Innovating in consumer electronics and mobile technology."
  },
  {
    id: 13,
    companyLogo: "https://cdn.simpleicons.org/uber",
    username: "@uber",
    employeeName: "Daniel Wilson",
    description: "Building smarter transportation and delivery solutions."
  },
  {
    id: 14,
    companyLogo: "https://cdn.simpleicons.org/airbnb",
    username: "@airbnb",
    employeeName: "Isabella Taylor",
    description: "Connecting travelers with unique places to stay."
  },
  {
    id: 15,
    companyLogo: "https://cdn.simpleicons.org/figma",
    username: "@figma",
    employeeName: "Ethan Martinez",
    description: "Creating collaborative design tools for modern teams."
  }
];


  return (
    <>
      

      {employees.map((e)=>{

        return <Card eName= {e.employeeName} clogo={e.companyLogo} disc={e.description} uname={e.username}/>

      })}
  
    </>
  );
}

export default App;
