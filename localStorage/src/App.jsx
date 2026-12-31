const App = () => {
  // localStorage.setItem("user", "Aditya");

  // const user = localStorage.getItem("user");
  // localStorage.setItem("age", 18);

  // console.log(user);

  // const age = localStorage.getItem("age");
  // console.log(age);

  // localStorage.removeItem("age");

  // const user = {
  //   username: "aditya",
  //   city: "ranchi",
  //   age: 18,
  // };
  // console.log(user);
  // localStorage.setItem("user", JSON.stringify(user));
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user);

  return <div>App</div>;
};

export default App;
