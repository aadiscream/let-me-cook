import { ArrowRight } from "lucide-react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full flex shrink-0 w-1/3 relative rounded-4xl overflow-hidden ">
      <img className="object-cover h-full " src={props.img}></img>
      <RightCardContent tag={props.tag} intro={props.intro} id={props.id} />
    </div>
  );
};

export default RightCard;
