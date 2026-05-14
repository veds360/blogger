import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

function App() {

    const [posts, setPosts] = useState([]);

    const [title, setTitle] = useState("");

    const [content, setContent] = useState("");

    const [search, setSearch] = useState("");

    const [editingId, setEditingId] =
    useState(null);


    // FETCH POSTS
    const fetchPosts = async () => {

        const res = await axios.get(
            "http://localhost:5000/posts"
        );

        setPosts(res.data);
    };


    useEffect(() => {
        fetchPosts();
    }, []);


    // ADD OR UPDATE POST
    const addPost = async () => {

        if (!title || !content) return;

        if (editingId) {

            await axios.put(

                `http://localhost:5000/posts/${editingId}`,

                {
                    title,
                    content
                }
            );

            setEditingId(null);

        } else {

            await axios.post(

                "http://localhost:5000/posts",

                {
                    title,
                    content
                }
            );
        }

        setTitle("");
        setContent("");

        fetchPosts();
    };


    // DELETE POST
    const deletePost = async (id) => {

        await axios.delete(
            `http://localhost:5000/posts/${id}`
        );

        fetchPosts();
    };


    // FILTER POSTS
    const filteredPosts = posts.filter(
        (post) =>

        post.title.toLowerCase()
        .includes(search.toLowerCase())
    );


    return (

        <div className="container">

            <h1>Mini Blog App</h1>


            <input
                className="search"
                type="text"
                placeholder="Search blogs..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />


            <div className="form">

                <input
                    type="text"
                    placeholder="Blog title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />


                <textarea
                    placeholder="Write your blog..."
                    value={content}
                    onChange={(e) =>
                        setContent(e.target.value)
                    }
                />


                <button onClick={addPost}>

                    {
                        editingId
                        ? "Update Blog"
                        : "Add Blog"
                    }

                </button>

            </div>


            {
                filteredPosts.length === 0 &&

                <p className="empty">
                    No blogs found.
                </p>
            }


            {
                filteredPosts.map((post) => (

                    <div
                        className="card"
                        key={post._id}
                    >

                        <h2>{post.title}</h2>

                        <p className="date">

                            {
                                new Date(
                                    post.createdAt
                                ).toLocaleString()
                            }

                        </p>

                        <p>{post.content}</p>


                        <div className="buttons">

                            <button

                                onClick={() => {

                                    setTitle(
                                        post.title
                                    );

                                    setContent(
                                        post.content
                                    );

                                    setEditingId(
                                        post._id
                                    );
                                }}

                            >
                                Edit
                            </button>


                            <button

                                onClick={() =>
                                    deletePost(post._id)
                                }

                            >
                                Delete
                            </button>

                        </div>

                    </div>
                ))
            }

        </div>
    );
}

export default App;