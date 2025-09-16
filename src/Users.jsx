import { use } from "react";

export default function Users({ fetUsers }) {
  const user = use(fetUsers);
  // console.log(user);

  return (
    <div className="card">
      <h2>User: {user.length}</h2>
    </div>
  );
}
