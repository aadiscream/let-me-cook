import React from "react";
import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full flex flex-col justify-between p-4">
      <h2 className="bg-white rounded-full flex justify-center items-center text-xl h-12 w-12 font-bold">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-xl leading-normal font-semibold  text-white mb-10">
          {props.intro}
        </p>
        <div className="flex justify-between items-center">
          <button className="bg-blue-600 text-white font-medium px-7 py-3 rounded-full text-lg">
            {props.tag}
          </button>
          <ArrowRight className="bg-blue-600 rounded-full h-12 w-12 text-white " />
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
