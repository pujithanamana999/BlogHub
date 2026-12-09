// =========================
// BlogHub JavaScript
// =========================





// =========================
// Login Protection
// =========================

const loggedInUser = localStorage.getItem("loggedInUser");

if (
    !loggedInUser &&
    window.location.pathname.includes("dashboard.html")
) {
    window.location.href = "login.html";
}
// =========================
// Dashboard - Fetch Blogs
// =========================

const blogsContainer = document.getElementById("blogsContainer");

if (blogsContainer) {

    fetch("http://localhost:5000/api/blogs")

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to fetch blogs");
            }

            return response.json();
        })

        .then(data => {

            blogsContainer.innerHTML = "";

            if (!data.blogs || data.blogs.length === 0) {

                blogsContainer.innerHTML = `
                    <p>No blogs available yet.</p>
                `;

                return;
            }


            data.blogs.forEach(blog => {

                const blogCard = document.createElement("div");

                blogCard.className = "blog-card";

                blogCard.innerHTML = `

    <h3>${blog.title}</h3>

    <p>
        <strong>Category:</strong>
        ${blog.category}
    </p>

    <p>
        <strong>Author:</strong>
        ${blog.author}
    </p>

    <p>
        ${blog.content}
    </p>

    <button
        class="auth-button"
        onclick="viewBlog('${blog._id}')">
        Read More
    </button>

    <button
        class="auth-button"
        onclick="editBlog('${blog._id}')">
        Edit
    </button>

    <button
        class="auth-button"
        onclick="deleteBlog('${blog._id}')">
        Delete
    </button>

`;

                blogsContainer.appendChild(blogCard);

            });

        })

        .catch(error => {

            console.error("Error fetching blogs:", error);

            blogsContainer.innerHTML = `
                <p>
                    Unable to load blogs. Please make sure the backend server is running.
                </p>
            `;

        });

}


// =========================
// Welcome User
// =========================

if (loggedInUser) {

    const user = JSON.parse(loggedInUser);

    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomeMessage) {

        welcomeMessage.textContent =
            `Welcome, ${user.name} 👋`;

    }

}


// =========================
// View Single Blog
// =========================

function viewBlog(id) {

    window.location.href = `blog-details.html?id=${id}`;

}

// =========================
// Edit Blog Navigation
// =========================

function editBlog(id) {

    if (!id) {
        alert("Invalid Blog ID!");
        return;
    }

    window.location.href = `edit-blog.html?id=${encodeURIComponent(id)}`;

}


// =========================
// Logout
// =========================

const logoutLink = document.getElementById("logoutLink");

if (logoutLink) {

    logoutLink.addEventListener("click", function(event) {

        event.preventDefault();

        localStorage.removeItem("loggedInUser");

        window.location.href = "login.html";

    });

}
// =========================
// Delete Blog
// =========================

async function deleteBlog(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:5000/api/blogs/${id}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (response.ok) {

            alert("Blog deleted successfully!");

            window.location.reload();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error("Delete error:", error);

        alert("Unable to delete blog.");

    }

}

// =========================
// Load Existing Blog for Editing
// =========================

const editBlogForm = document.getElementById("editBlogForm");

if (editBlogForm) {

    const params = new URLSearchParams(window.location.search);
    const blogId = params.get("id");

    if (!blogId) {

        alert("Blog ID is missing!");
        window.location.href = "dashboard.html";

    } else {

        fetch(`http://localhost:5000/api/blogs/${blogId}`)

            .then(response => {

                if (!response.ok) {
                    throw new Error("Blog not found");
                }

                return response.json();

            })

            .then(data => {

                const blog = data.blog;

                document.getElementById("title").value = blog.title;
                document.getElementById("category").value = blog.category;
                document.getElementById("author").value = blog.author;
                document.getElementById("content").value = blog.content;

            })

            .catch(error => {

                console.error("Error loading blog:", error);

                alert("Unable to load blog details.");

                window.location.href = "dashboard.html";

            });

    }

}

// Update Blog

if (editBlogForm) {
    editBlogForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const params = new URLSearchParams(window.location.search);
        const blogId = params.get("id");

        const updatedBlog = {
            title: document.getElementById("title").value,
            category: document.getElementById("category").value,
            author: document.getElementById("author").value,
            content: document.getElementById("content").value
        };

        try {
            const response = await fetch(
                `http://localhost:5000/api/blogs/${blogId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedBlog)
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Blog updated successfully!");
                window.location.href = "dashboard.html";
            } else {
                alert(data.message || "Unable to update blog.");
            }
        } catch (error) {
            console.error("Update error:", error);
            alert("Unable to connect to the backend.");
        }
    });
}
