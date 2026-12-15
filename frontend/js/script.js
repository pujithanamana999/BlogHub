
(function () {
    "use strict";

    // =====================================
    // BlogHub Professional Notifications
    // =====================================

    function showToast(message, type) {
        type = type || "success";

        var container = document.getElementById("toastContainer");

        if (!container) {
            container = document.createElement("div");
            container.id = "toastContainer";
            document.body.appendChild(container);
        }

        var settings = {
            success: { icon: "✅", color: "#16a34a" },
            error: { icon: "❌", color: "#dc2626" },
            warning: { icon: "⚠️", color: "#d97706" },
            info: { icon: "ℹ️", color: "#2563eb" }
        };

        var selected = settings[type] || settings.success;

        var toast = document.createElement("div");
        toast.className = "bloghub-toast";

        toast.style.borderLeft = "4px solid " + selected.color;

        var icon = document.createElement("span");
        icon.textContent = selected.icon;

        var messageText = document.createElement("span");
        messageText.textContent = message;

        toast.appendChild(icon);
        toast.appendChild(messageText);
        container.appendChild(toast);

        setTimeout(function () {
            toast.classList.add("toast-hide");

            setTimeout(function () {
                toast.remove();

                if (container.children.length === 0) {
                    container.remove();
                }
            }, 300);
        }, 3500);
    }

    // Notification CSS
    var style = document.createElement("style");

    style.textContent = `
        #toastContainer {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 99999;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .bloghub-toast {
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 250px;
            max-width: 360px;
            padding: 15px 18px;
            background: #ffffff;
            color: #1f2937;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.12);
            font-family: Arial, sans-serif;
            font-size: 14px;
            animation: toastShow 0.3s ease;
            transition: opacity 0.3s, transform 0.3s;
        }

        .bloghub-toast span:first-child {
            font-size: 19px;
        }

        .toast-hide {
            opacity: 0;
            transform: translateX(20px);
        }

        @keyframes toastShow {
            from {
                opacity: 0;
                transform: translateX(20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @media (max-width: 480px) {
            #toastContainer {
                left: 12px;
                right: 12px;
                top: 12px;
            }

            .bloghub-toast {
                min-width: 0;
                max-width: 100%;
            }
        }
    `;

    document.head.appendChild(style);

    // Show messages after page navigation
    var savedMessage = sessionStorage.getItem("bloghubMessage");
    var savedType = sessionStorage.getItem("bloghubMessageType");

    if (savedMessage) {
        sessionStorage.removeItem("bloghubMessage");
        sessionStorage.removeItem("bloghubMessageType");

        showToast(savedMessage, savedType || "success");
    }

    function setFlashMessage(message, type) {
        sessionStorage.setItem("bloghubMessage", message);
        sessionStorage.setItem("bloghubMessageType", type || "success");
    }

    // =====================================
    // Authentication
    // =====================================

    function getAuthHeaders() {
        return {
            Authorization: "Bearer " + localStorage.getItem("token")
        };
    }

    var loggedInUser = localStorage.getItem("loggedInUser");
    var authToken = localStorage.getItem("token");

    if (
        (!loggedInUser || !authToken) &&
        window.location.pathname.includes("dashboard.html")
    ) {
        window.location.href = "login.html";
        return;
    }

    function handleUnauthorized() {
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");

        setFlashMessage(
            "Your session has expired. Please log in again. 🔐",
            "warning"
        );

        window.location.href = "login.html";
    }

    // =====================================
    // Dashboard - Fetch Blogs
    // =====================================

    async function fetchBlogs() {
        var blogsContainer = document.getElementById("blogsContainer");

        if (!blogsContainer) return;

        blogsContainer.textContent = "⏳ Loading your articles...";

        try {
            var response = await fetch("https://bloghub-qxkl.onrender.com/api/blogs", {
                method: "GET",
                headers: getAuthHeaders()
            });

            var data = await response.json();

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            if (!response.ok) {
                throw new Error(data.message || "Unable to fetch articles.");
            }

            blogsContainer.innerHTML = "";

            if (!data.blogs || data.blogs.length === 0) {
                var emptyMessage = document.createElement("p");
                emptyMessage.textContent =
                    "📝 No articles yet. Start sharing your ideas today!";

                blogsContainer.appendChild(emptyMessage);
                return;
            }

            data.blogs.forEach(function (blog) {
                var blogCard = document.createElement("div");
                blogCard.className = "blog-card";

                var title = document.createElement("h3");
                title.textContent = blog.title;

                var category = document.createElement("p");
                category.textContent = "📂 Category: " + blog.category;

                var author = document.createElement("p");
                author.textContent = "✍️ Author: " + blog.author;

                var content = document.createElement("p");
                content.textContent = blog.content;

                var actions = document.createElement("div");
                actions.className = "blog-actions";

                var readButton = document.createElement("button");
                readButton.className = "read-more-button";
                readButton.textContent = "📖 Read More";

                readButton.addEventListener("click", function () {
                    viewBlog(blog._id);
                });

                var editButton = document.createElement("button");
                editButton.className = "edit-button";
                editButton.textContent = "✏️ Edit";

                editButton.addEventListener("click", function () {
                    editBlog(blog._id);
                });

                var deleteButton = document.createElement("button");
                deleteButton.className = "delete-button";
                deleteButton.textContent = "🗑️ Delete";

                deleteButton.addEventListener("click", function () {
                    deleteBlog(blog._id);
                });

                actions.appendChild(readButton);
                actions.appendChild(editButton);
                actions.appendChild(deleteButton);

                blogCard.appendChild(title);
                blogCard.appendChild(category);
                blogCard.appendChild(author);
                blogCard.appendChild(content);
                blogCard.appendChild(actions);

                blogsContainer.appendChild(blogCard);
            });

        } catch (error) {
            console.error("Fetch blogs error:", error);

            blogsContainer.textContent =
                "⚠️ Unable to load articles. Please try again.";

            showToast(
                "Unable to load articles. Please try again. ⚠️",
                "error"
            );
        }
    }

    // =====================================
    // Welcome User
    // =====================================

    if (loggedInUser) {
        try {
            var user = JSON.parse(loggedInUser);
            var welcomeMessage = document.getElementById("welcomeMessage");

            if (welcomeMessage) {
                welcomeMessage.textContent =
                    "Welcome back, " + user.name + "! 👋";
            }
        } catch (error) {
            console.error("User data error:", error);
        }
    }

    // =====================================
    // View Blog
    // =====================================

    function viewBlog(id) {
        window.location.href =
            "blog-details.html?id=" + encodeURIComponent(id);
    }

    // =====================================
    // Edit Blog
    // =====================================

    function editBlog(id) {
        if (!id) {
            showToast("Invalid article ID. ⚠️", "error");
            return;
        }

        window.location.href =
            "edit-blog.html?id=" + encodeURIComponent(id);
    }

    // =====================================
    // Logout
    // =====================================

    var logoutLink = document.getElementById("logoutLink");

    if (logoutLink) {
        logoutLink.addEventListener("click", function (event) {
            event.preventDefault();

            localStorage.removeItem("token");
            localStorage.removeItem("loggedInUser");

            setFlashMessage(
                "You have been logged out securely. 👋",
                "success"
            );

            window.location.href = "login.html";
        });
    }

    // =====================================
    // Delete Blog
    // =====================================

    async function deleteBlog(id) {
        if (!confirm("🗑️ Are you sure you want to delete this article?")) {
            return;
        }

        try {
            var response = await fetch(
                "https://bloghub-qxkl.onrender.com/api/blogs/" + id,
                {
                    method: "DELETE",
                    headers: getAuthHeaders()
                }
            );

            var data = await response.json();

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            if (response.ok) {
                showToast(
                    "Your article has been deleted successfully. 🗑️",
                    "success"
                );

                await fetchBlogs();

            } else {
                showToast(
                    data.message || "Unable to delete article. ⚠️",
                    "error"
                );
            }

        } catch (error) {
            console.error("Delete error:", error);

            showToast(
                "Unable to connect to the server. ❌",
                "error"
            );
        }
    }

    // =====================================
    // Edit Blog Form
    // =====================================

    var editBlogForm = document.getElementById("editBlogForm");

    if (editBlogForm) {
        var params = new URLSearchParams(window.location.search);
        var blogId = params.get("id");

        if (!blogId) {
            setFlashMessage("Article ID is missing. ⚠️", "error");
            window.location.href = "dashboard.html";
            return;
        }

        fetch("https://bloghub-qxkl.onrender.com/api/blogs/" + encodeURIComponent(blogId), {
            method: "GET",
            headers: getAuthHeaders()
        })
        .then(async function (response) {
            var data = await response.json();

            if (response.status === 401) {
                handleUnauthorized();
                throw new Error("Unauthorized access");
            }

            if (!response.ok) {
                throw new Error(data.message || "Article not found.");
            }

            return data;
        })
        .then(function (data) {
            var blog = data.blog;

            document.getElementById("title").value = blog.title;
            document.getElementById("category").value = blog.category;
            document.getElementById("author").value = blog.author;
            document.getElementById("content").value = blog.content;
        })
        .catch(function (error) {
            console.error("Load article error:", error);

            if (error.message !== "Unauthorized access") {
                setFlashMessage(
                    "Unable to load article details. ⚠️",
                    "error"
                );

                window.location.href = "dashboard.html";
            }
        });

        // Update Blog
        editBlogForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            var params = new URLSearchParams(window.location.search);
            var currentBlogId = params.get("id");

            var updatedBlog = {
                title: document.getElementById("title").value.trim(),
                category: document.getElementById("category").value,
                author: document.getElementById("author").value.trim(),
                content: document.getElementById("content").value.trim()
            };

            try {
                var response = await fetch(
                    "https://bloghub-qxkl.onrender.com/api/blogs/" + encodeURIComponent(currentBlogId),
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            ...getAuthHeaders()
                        },
                        body: JSON.stringify(updatedBlog)
                    }
                );

                var data = await response.json();

                if (response.status === 401) {
                    handleUnauthorized();
                    return;
                }

                if (response.ok) {
                    setFlashMessage(
                        "Your article has been updated successfully! ✨",
                        "success"
                    );

                    window.location.href = "dashboard.html";

                } else {
                    showToast(
                        data.message || "Unable to update article. ⚠️",
                        "error"
                    );
                }

            } catch (error) {
                console.error("Update error:", error);

                showToast(
                    "Unable to connect to the server. ❌",
                    "error"
                );
            }
        });
    }

    // =====================================
    // Make Functions Available
    // =====================================

    window.viewBlog = viewBlog;
    window.editBlog = editBlog;
    window.deleteBlog = deleteBlog;

    // Load Dashboard Blogs
    fetchBlogs();

})();
