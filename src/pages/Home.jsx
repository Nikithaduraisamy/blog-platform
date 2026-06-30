import {
useContext
}
from "react";

import {
BlogContext
}
from "../context/BlogContext";

function Home(){

const {
posts
}
=
useContext(
BlogContext
);

return(

<div
className="page"
>

<h1>
All Blogs
</h1>

{
posts.map(
(
post,
index
)=>(

<div
key={
index
}
>

<h2>
{
post.title
}
</h2>

<p>
{
post.content
}
</p>

<hr/>

</div>

)
)

}

</div>

);

}

export default Home;