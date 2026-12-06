import React from "react";
import "./App.css";
import Cards from './components/cards'

const App = () => {

  const datas = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?cs=srgb&dl=cold-snow-dawn-618833.jpg&fm=jpg",
    date: "4 days ago",
    title: "Mountain Adventure",
    description: "Explore the beautiful mountains and enjoy the peaceful atmosphere of nature.",
    read: "Read",
    views: 5123,
    comments: 120
  },
  {
    id: 2,
    image: "https://w0.wallpaperitem.com/wallpaper/977/417/HD-wallpaper-mountain-landscape-nature-ultra-nature-mountains-scenery-mountain.jpg",
    date: "2 days ago",
    title: "Summer Vacation",
    description: "Discover amazing beaches, enjoy the sunshine, and create unforgettable memories.",
    read: "Read",
    views: 3245,
    comments: 85
  },
  {
    id: 3,
    image: "https://th.bing.com/th/id/OIP.55iQ3f91peIJtnpRE_DPggHaE7?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    date: "1 day ago",
    title: "Into The Forest",
    description: "Experience the beauty of green forests and discover the hidden wonders of nature.",
    read: "Read",
    views: 7890,
    comments: 210
  },
  {
    id: 4,
    image: "https://tse4.mm.bing.net/th/id/OIP.2DYrOvsVlybQu_05vQ75twHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    date: "Just now",
    title: "City Life",
    description: "Explore the busy streets, beautiful architecture, and exciting city lifestyle.",
    read: "Read",
    views: 4567,
    comments: 96
  }
];





  return (
    <div className="parent">
      {/* <Cards />
       <Cards /> */}

       {datas.map((elem,x) => {
              return <Cards data={elem} key={x}/>  
       })
       
       }






    </div>
  );
};

export default App;
