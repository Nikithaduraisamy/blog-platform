import { useState, useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import { useNavigate } from "react-router-dom";

function CreatePost() {

const { posts, setPosts } =
useContext(BlogContext);

const navigate =
useNavigate();

const [title,setTitle] =
useState("");

const [content,setContent] =
useState("");

function publish(e){

e.preventDefault();

setPosts([
...posts,
{
title,
content
}
]);

navigate("/");

}

return (

<div className="page">

<h1>Create Blog</h1>

<form onSubmit={publish}>

<input
value={title}
onChange={(e)=>
setTitle(
e.target.value
)}
placeholder="Title"
/>

<textarea
value={content}
onChange={(e)=>
setContent(
e.target.value
)}
placeholder="Content"
/>

<button>
Publish
</button>

</form>

</div>

);

}

export default CreatePost;