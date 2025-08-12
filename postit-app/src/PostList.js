import React, { useEffect, useState } from "react";
import { db } from "./firebaseConfig";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>
          <p>{post.text}</p>
          {post.imageUrl && <img src={post.imageUrl} alt="uploaded" width="200" />}
        </div>
      ))}
    </div>
  );
}

export default PostList;
