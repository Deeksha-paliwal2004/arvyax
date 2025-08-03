import React from 'react'
import { useState } from 'react'  

const Sessions_Editor = () => {
        const [title, setTitle] = useState("");
        const [tags, setTags] = useState("");
        const [url, setUrl] = useState("");
        const [message, setMessage] = useState("");

        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const token = localStorage.getItem("token");

        const formatTags = () =>
        tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");


      const clearForm = () => {
        setTitle("");
       setTags("");
       setUrl("");
      }

        const saveDraft = async (e) => {
        e.preventDefault();
    setMessage("");

    const response = await fetch( `${API_URL}/my-sessions/save-draft` , {
      method: "POST",
      headers: { "Content-Type": "application/json" ,Authorization: `Bearer ${token}`},
      body: JSON.stringify({
        title: title,
        tags: formatTags(),
        json_file_url: url,
         status: "draft"
      }),
    });

    const data = await response.json();
     

    if (response.ok) {
      setMessage(" Draft saved!");
      clearForm();
       
    } else {
      setMessage("  Error saving draft");
    }
    
  };


const publish  = async (e) => {
     e.preventDefault();
    setMessage("");

    const response = await fetch( `${API_URL}/my-sessions/publish` , {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        
        title : title,
        tags: formatTags(),
        json_file_url: url,
         status: "published",
      }),
    });

    const data = await response.json();
     

    if (response.ok) {
      setMessage(" Session published!");
      clearForm();
    } else {
      setMessage("  Error publishing session");
    }
     
  };


  return (
    <div>
      <div className="editor-form">
        <form  >
             <label>Title:
                <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)}/>
             </label>
             <label>Tags:
                <input type="text" value={tags} onChange={(e)=> setTags(e.target.value)}/>
             </label>
             <label>JSON_URL:
                <input type="text" value={url} onChange={(e)=> setUrl(e.target.value)}/>
             </label>
             <button type="button" onClick= {saveDraft}>Save as Draft</button>
             <button type="button" onClick= {publish}>Publish</button>

        </form>
        {message}
      </div>
    </div>
  )
}

export default Sessions_Editor
