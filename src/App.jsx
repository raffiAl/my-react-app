import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import About from "./About";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const endpoint = "https://jsonplaceholder.typicode.com/users";

      try {
        setLoading(true);
        await new Promise((r) => setTimeout(r, 3000));
        const response = await fetch(endpoint);
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        console.error("Gagal mengambil data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <BrowserRouter>
      <nav className="flex justify-center mb-4 bg-white p-4 gap-4">
        <Link to="/" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Home</Link> &nbsp;|&nbsp;
        <Link to="/About" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">About</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              {loading ? (
                <p>Lagi ngambil data, sabar ya!</p>
              ) : (
                <div className="container">
                  <h1>Data dari internet</h1>
                  <div className="list-container">
                    {users.map((user) => (
                      <div key={user.id} className="card">
                        <h2>{user.name}</h2>
                        <p>{user.email}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          }
        />

        <Route
          path="/About"
          element={
            <>
              <About />
            </>
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}
