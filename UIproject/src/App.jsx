import React from "react";
import Section1 from "./components/Section1/section1";
import Section2 from "./components/Section2/section2";

const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1758520145178-29eafeda9908?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro:
        "Prime customers, that have access to bank credit and are satisfied with the current product",
      tag: "Satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro:
        "Prime customers, that have access to bank credit and are not satisfied with the current service",
      tag: "UnderServed",
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro:
        "Customers from near-prime and sub-prime segments with no access to bankcredit",
      tag: "Underbanked",
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro:
        "Customers from near-prime and sub-prime segments with no access to bankcredit",
      tag: "Underbanked",
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro:
        "Customers from near-prime and sub-prime segments with no access to bankcredit",
      tag: "Underbanked",
    },
  ];

  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
