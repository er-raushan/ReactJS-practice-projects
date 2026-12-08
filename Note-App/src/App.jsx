import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [descript, setdescript] = useState("");
  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title);
    console.log(descript);

    if (title != "") {
      const copyTask = [...tasks];
      copyTask.push({ Title: title, Desc: descript });
      setTasks(copyTask);
    }

    setdescript("");
    setTitle("");
  };

  return (
    <div className="bg-black h-screen text-white flex">
     
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className=" h-80 w-2/5 flex flex-col gap-5 p-5 my-5"
        >
          {/* //Heading */}

          <input
            type="text"
            placeholder="Add Heading ..."
            className="border p-5 px-10 rounded-xl font-medium"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />

          {/* // descriptionnnnnn */}

          <input
            type="text"
            placeholder="Add Description ..."
            className="border p-10 rounded-xl font-medium"
            value={descript}
            onChange={(e) => {
              setdescript(e.target.value);
            }}
          />

          <button className="bg-gray-700 w-2/3 p-2 mx-auto rounded-xl active:scale-95">
            Add Task
          </button>
        </form>
    

 <div className="mx-2 w-3/5 border-l-2">
 <h2 className="text-2xl text-white text-center underline my-2">-: All Notes :-</h2>
      <div id="Allnotes" className="h-full w-full mx-2 flex gap-4 flex-wrap">
     
        {tasks.map(function (ele, i) {
       
          return (
            <div
              key={i}
              className="shrink-0 bg-white h-50 w-50 rounded-xl text-black p-2"
            >
              <h3 className="font-bold text-center text-xl">{ele.Title}</h3>
              
              <p className="text-l">{ele.Desc}</p>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
};

export default App;
