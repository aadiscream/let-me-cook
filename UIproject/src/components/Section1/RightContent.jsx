import { useEffect, useRef } from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    let direction = 1; // 1 = right, -1 = left

    const interval = setInterval(() => {
      if (!container) return;

      container.scrollLeft += direction;

      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth
      ) {
        direction = -1;
      }

      if (container.scrollLeft <= 0) {
        direction = 1;
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      id="right"
      ref={containerRef}
      className="h-full w-3/4 p-4 flex gap-10 overflow-x-auto hide-scrollbar"
    >
      {props.users.map((elem, index) => (
        <RightCard
          key={index}
          id={index}
          img={elem.img}
          tag={elem.tag}
          intro={elem.intro}
        />
      ))}
    </div>
  );
};

export default RightContent;
