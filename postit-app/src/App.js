// import React, { useState, useEffect } from "react";
// import AuthForm from "./AuthForm";
// import PostForm from "./PostForm";
// import PostList from "./PostList";
// import { auth } from "./firebaseConfig";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import './App.css';
// function App() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (u) => setUser(u));
//     return () => unsub();
//   }, []);

//   if (!user) return <AuthForm setUser={setUser} />;

//   return (
//     <div>
//       <h1>Welcome, {user.email}</h1>
//       <button onClick={() => signOut(auth)}>Logout</button>
//       <PostForm />
//       <PostList />
//     </div>
//   );
// }

// export default App;



import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🚀 PostIt Cloud</h1>
      </header>

      <main className="app-main">
        <div className="neon-card">
          <h2>Create Your Note</h2>
          <textarea placeholder="Type something cool..."></textarea>
          <button>Post It</button>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2025 PostIt Cloud. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
// import React, { useState, useEffect } from "react";
// import AuthForm from "./AuthForm";
// import PostForm from "./PostForm";
// import PostList from "./PostList";
// import { auth } from "./firebaseConfig";
// import { onAuthStateChanged, signOut } from "firebase/auth";

// function App() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (u) => setUser(u));
//     return () => unsub();
//   }, []);

//   if (!user) return <AuthForm setUser={setUser} />;

//   return (
//     <div>
//       <h1>Welcome, {user.email}</h1>
//       <button onClick={() => signOut(auth)}>Logout</button>
//       <PostForm />
//       <PostList />
//     </div>
//   );
// }

// export default App;


// src/App.js
// import React, { useState } from "react";
// import AuthForm from "./AuthForm";
// import PostForm from "./PostForm";
// import PostList from "./PostList";

// function App() {
//   const [user, setUser] = useState(null);

//   return (
//     <div>
//       <header style={{
//         padding: "20px",
//         textAlign: "center",
//         background: "linear-gradient(to right, #00ff99, #003300)",
//         color: "black",
//         fontSize: "2rem",
//         fontWeight: "bold",
//         boxShadow: "0 0 20px #00ff99"
//       }}>
//         🚀 PostIt Cloud
//       </header>

//       {!user ? (
//         <AuthForm setUser={setUser} />
//       ) : (
//         <>
//           <PostForm user={user} />
//           <PostList user={user} />
//         </>
//       )}
//     </div>
//   );
// }

// export default App;
