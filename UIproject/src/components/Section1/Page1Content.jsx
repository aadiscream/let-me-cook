import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1Content = (props) => {
  return (
    <div className="pb-3 h-[90vh] flex  gap-10 items-center px-10">
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  );
};

export default Page1Content;
