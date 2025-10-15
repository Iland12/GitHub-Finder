import { useState } from "react";
import "./index.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const getUser = async () => {
    if (!username) {
      alert("Please enter a username");
      return;
    }

    setError("");
    setUser(null);
    setRepos([]);

    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      const userData = await userRes.json();

      if (userData.message === "Not Found") {
        setError("User not found");
        return;
      }

      const reposRes = await fetch(`https://api.github.com/users/${username}/repos`);
      const reposData = await reposRes.json();

      setUser(userData);
      setRepos(reposData.slice(0, 5));
    } catch (err) {
      setError("Failed to fetch user data");
    }
  };

  return (
    <div>
      <link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
  integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
/>

      <h1><i className="fa-brands fa-github"></i> GitHub User Finder</h1>
      <p>Search for any GitHub user to see their profile and repositories</p>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub Username"
      />
      <button onClick={getUser}>Search</button>

      {error && <p>{error}</p>}

      {user && (
        <div className="card">
          <img src={user.avatar_url} className="avatar" alt="avatar" />
          <h2>{user.name || user.login}</h2>
          <p>{user.bio || "No bio available"}</p>
          <p>
            {user.location || "Not specified"} | Joined{" "}
            {new Date(user.created_at).toDateString()}
          </p>
          <a href={user.html_url} target="_blank">View Profile</a>
          <p>Followers: {user.followers} | Following: {user.following}</p>
          <p>Repositories: {user.public_repos}</p>
          <h3>Latest Repositories</h3>
          {repos.map((repo) => (
            <div className="repo" key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
