import React, { useState } from "react";
import { db, storage, auth } from "./firebaseConfig";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function PostForm() {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);

  const handlePost = async (e) => {
    e.preventDefault();
    let imageUrl = "";
    if (file) {
      const fileRef = ref(storage, `images/${file.name}`);
      const snapshot = await uploadBytes(fileRef, file);
      imageUrl = await getDownloadURL(snapshot.ref);
    }

    await addDoc(collection(db, "posts"), {
      text,
      imageUrl,
      userId: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });

    setText("");
    setFile(null);
  };

  return (
    <form onSubmit={handlePost}>
      <textarea placeholder="Write something..." onChange={(e) => setText(e.target.value)} />
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button type="submit">Post</button>
    </form>
  );
}

export default PostForm;
