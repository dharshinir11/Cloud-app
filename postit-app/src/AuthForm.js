// import React, { useState } from "react";
// import { auth } from "./firebaseConfig";
// import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

// function AuthForm({ setUser }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLogin, setIsLogin] = useState(true);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const userCredential = isLogin
//         ? await signInWithEmailAndPassword(auth, email, password)
//         : await createUserWithEmailAndPassword(auth, email, password);
//       setUser(userCredential.user);
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
//       <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
//       <p onClick={() => setIsLogin(!isLogin)}>
//         {isLogin ? "Don't have an account?" : "Already have an account?"}
//       </p>
//     </form>
//   );
// }

// export default AuthForm;


// src/AuthForm.js
import React from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./firebaseConfig";

const AuthForm = ({ setUser }) => {
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      setUser(user); // send user to parent (App)
      console.log("User signed in:", user.displayName);
    } catch (error) {
      console.error("Authentication error:", error.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <button onClick={signInWithGoogle} style={{
        padding: "12px 24px",
        fontSize: "16px",
        borderRadius: "8px",
        border: "none",
        background: "linear-gradient(to right, #00ff99, #00cc66)",
        color: "black",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0px 0px 10px #00ff99",
      }}>
        Sign in with Google 🚀
      </button>
    </div>
  );
};

export default AuthForm;
