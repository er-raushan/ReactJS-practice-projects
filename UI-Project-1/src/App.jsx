import React from "react";
import Section2 from "./components/section2/Section2";
import Section1 from "./components/section1/Section1";
const App = () => {
  const data = [
    {id:1,
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      des: "",
      buttontext: "Satiisfied",
    },
    {id:2,
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      des: "",
      buttontext: "underpayed",
    },
    {id:3,
      img: "https://images.unsplash.com/photo-1796577138913-d0f57103ff07?q=80&w=731&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      des: "",
      buttontext: "Underserved",
    },

       {id:4,
      img: "https://images.unsplash.com/photo-1796491597723-2ef3ae0a1914?q=80&w=731&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      des: "",
      buttontext: "unemployed",
    },


       { id:5,
      img: "https://images.unsplash.com/photo-1796323034519-a7922db3ab6a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      des: "",
      buttontext: "unemployed",
    },



  ];

  return (
    <div>
      <Section1 data={data}/>
      <Section2 />
    </div>
  );
};

export default App;
