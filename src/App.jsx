import { Suspense } from "react";
import "./App.css";
import Batsman from "./Batsman";
import Counter from "./Counter";
import Users from "./Users";
import Friends from "./Friends";
import Posts from "./Posts";
import Players from "./Players";

// const fetchUsers = fetch(`https://jsonplaceholder.typicode.com/users`).then(
//   (res) => res.json()
// );

// const fetchFriends = async () => {
//   const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
//   return res.json();
// };

// const fetchPost = async () => {
//   const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
//   return res.json();
// };

function App() {
  // const fetchPromise = fetchFriends();
  // const postPromise = fetchPost();

  // function handleClick() {
  //   alert("I am click");
  // }
  // const handleClick3 = () => {
  //   alert("hanlde clcik3");
  // };
  // const handleClick5 = (num) => {
  //   const newNum = num + 5;
  //   alert(newNum);
  // };

  return (
    <>
      <Players />
      {/* <Suspense fallback={<p>All Posts are comming.....</p>}>
        <Posts postPromise={postPromise} />
      </Suspense> */}
      {/* <h1>Vite + React</h1> */}
      {/* <Suspense fallback={<p>Friends are comming for treat</p>}>
        <Friends fetchPromise={fetchPromise} />
      </Suspense> */}
      {/* <Suspense fallback={<h3>Loading....</h3>}>
        <Users fetUsers={fetchUsers} />
      </Suspense> */}
      {/* <Batsman />
      <Counter />
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick3}>Click Me3</button>
      <button onClick={() => handleClick5(10)}>Click Me5</button> */}
    </>
  );
}

export default App;
