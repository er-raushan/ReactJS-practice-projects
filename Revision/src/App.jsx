import React from "react";

import Newcard from "./components/newCard";

const App = () => {
  return (
    <div className="parent">
      <Newcard
        url="https://images.unsplash.com/photo-1795675231314-537f93b1348e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        title="Cars"
      />
      <Newcard
        url="https://plus.unsplash.com/premium_photo-1794643467116-a007f3a796c3?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        title="GreenLand"
      />

      <Newcard
        url="https://images.unsplash.com/photo-1783454415048-924e29a16c83?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        title="Darkmoon"
      />
    </div>
  );
};

export default App;
