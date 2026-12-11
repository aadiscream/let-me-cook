import React from "react";
import "./App.css";
import Cards from "./components/cards";
import User from "./components/user";

function App() {
  const jobOpenings = [
    {
      brandLogo:
        "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3YxMDkxLTAzLXhfMS5qcGc.jpg",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Engineer, React",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hour",
      location: "Menlo Park, USA",
    },
    {
      brandLogo:
        "data:image/png;base64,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",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Backend Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$78/hour",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMDiQXPsZ8y3n8gb8JJlH12sTE23EHY9RXnj66YDA5wA&s=10",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$90/hour",
      location: "Cupertino, USA",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVrjNLdc96EC-wh8zkwU27CUTvRisRZ2VK5WVPpCtbvA&s=10",
      companyName: "Netflix",
      datePosted: "3 days ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$120/hour",
      location: "Los Gatos, USA",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSGAxmwkCKXPl026zLJcJcFZu6Rqqs4EeMguLhOjKfmg&s=10",
      companyName: "Google",
      datePosted: "4 days ago",
      post: "Software Engineer, Cloud",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$85/hour",
      location: "Bengaluru, India",
    },
    {
      brandLogo:
        "data:image/png;base64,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",
      companyName: "Microsoft",
      datePosted: "6 days ago",
      post: "AI Solutions Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$62/hour",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3oty8n7SALHVTKTCmsJKjyhaZ2hyGPidreKWPw-B4Sw&s=10",
      companyName: "IBM",
      datePosted: "10 days ago",
      post: "Cloud Infrastructure Analyst",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$54/hour",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/thumbnails/020/336/484/small/tesla-logo-tesla-icon-transparent-png-free-vector.jpg",
      companyName: "Tesla",
      datePosted: "3 weeks ago",
      post: "Full Stack Web Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$82/hour",
      location: "Austin, USA",
    },
    {
      brandLogo:
        "https://images.icon-icons.com/2699/PNG/512/nvidia_logo_icon_169902.png",
      companyName: "NVIDIA",
      datePosted: "2 days ago",
      post: "Deep Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$115/hour",
      location: "Bengaluru, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKmL0_cENbOypRFI9Wgyua5QU4Y0WZBcKmRrhwlRGwew&s=10",
      companyName: "Oracle",
      datePosted: "8 days ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hour",
      location: "Mumbai, India",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Cards
              brandLogo={elem.brandLogo}
              companyName={elem.companyName}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
}

export default App;
