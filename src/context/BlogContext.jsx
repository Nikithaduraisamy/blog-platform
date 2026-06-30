import {
createContext,
useState
} from "react";

export const BlogContext =
createContext();

function BlogProvider({
children
}) {

const [posts,
setPosts] =
useState([]);

return (

<BlogContext.Provider
value={{
posts,
setPosts
}}
>

{children}

</BlogContext.Provider>

);

}

export default BlogProvider;