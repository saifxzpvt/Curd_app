import { useEffect, useState } from "react";
import api from "../api/userApi";

function Home() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);


const fetchUsers = async () => {
  setLoading(true);

  try {
    const response = await api.get("/users");
    setUsers(response.data);
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchUsers();
}, []);

  return (
    <div className="p-5 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-5">
        CRUD User Dashboard
      </h1>

      <div className="flex gap-3 mb-5">
        <input
          type="text"
          placeholder="Search user..."
          className="border p-2 rounded-lg w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

     <button
  onClick={async () => {
    const name = prompt("Enter name");
    const email = prompt("Enter email");

    if (!name || !email) {
  alert("Please fill all fields");
      return;
    }

    try {
      await api.post("/users", {
        name,
        email,
      });

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  }}
  className="bg-black text-white px-4 rounded-lg"
>
  Add User
</button>

      </div>

{loading && (
  <p className="mb-4 text-gray-500">
    Loading users...
  </p>
)}

      <div className="grid gap-4">

{users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase())
).length === 0 && (
  <p className="text-gray-500">
    No users found
  </p>
)}

        {users
          .filter((user) =>
            user.name
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((user) => (
            <div
              key={user.id}
              className="border p-4 rounded-lg shadow"
            >
              <h2 className="text-xl font-semibold">
                {user.name}
              </h2>

              <p className="text-gray-600">
                {user.email}
              </p>

              <div className="flex gap-2 mt-3">
               
               <button
  onClick={() => {
    alert(`Name: ${user.name}\nEmail: ${user.email}`);
  }}
  className="bg-blue-500 text-white px-3 py-1 rounded"
>
  View
</button>

               <button
  onClick={async () => {
    const newName = prompt("Enter new name", user.name);
    const newEmail = prompt("Enter new email", user.email);

    if (!newName || !newEmail) {
  alert("Please fill all fields");
      return;
    }

    try {
      await api.patch(`/users/${user.id}`, {
        name: newName,
        email: newEmail,
      });

      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  }}
  className="bg-yellow-500 text-white px-3 py-1 rounded"
>
  Edit
</button>


                <button
  onClick={async () => {
    try {
      await api.delete(`/users/${user.id}`);
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  }}
  className="bg-red-500 text-white px-3 py-1 rounded"
>
  Delete
</button>

              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Home;