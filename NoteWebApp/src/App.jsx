import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, settitle] = useState("");
  const [details, setdetails] = useState("");
  const [task, settask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, details });
    settask(copyTask);

    settitle("");
    setdetails("");
  };
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    settask(copyTask);
  };

  return (
    <div className="h-screen">
      <form
        className="flex gap-4 items-start flex-col justify-between p-10"
        onSubmit={submitHandler}
      >
        {/* TITLE */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="py-2 w-full font-medium outline-none px-5 border-2 rounded"
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        {/* DETAILS */}
        <textarea
          className="py-2 font-medium px-5 w-full outline-none border-2 h-30 rounded"
          placeholder="Write Details"
          value={details}
          onChange={(e) => {
            setdetails(e.target.value);
          }}
        />

        {/* ADD NOTE BUTTON */}
        <button
          type="submit"
          className="bg-white outline-none w-full active:bg-gray-400 active:scale-95 text-black px-5 py-2 rounded"
        >
          Add Notes
        </button>
      </form>

      {/* RECENT NOTES */}
      <div className="lg:w-1/2 p-5">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-full p-10 overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-52 relative w-40 rounded-2xl p-4 text-black overflow-auto notepad"
              >
                <h2
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="absolute top-5 right-5 cursor-pointer active:scale-95 bg-red-800 rounded-full"
                >
                  <X size={16} strokeWidth={2.75} />
                </h2>
                <h2 className="text-lg font-bold ">{elem.title}</h2>

                <p className="mt-3 text-sm ">{elem.details}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
