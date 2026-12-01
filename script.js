const postForm = document.getElementById("postForm")
const titleInput = document.getElementById("title")
const contentInput = document.getElementById("content")

const titleError = document.getElementById("titleError")
const contentError = document.getElementById("contentError")

const postsContainer = document.getElementById("postsContainer")

let posts = JSON.parse(localStorage.getItem("posts")) || []

let editPostId = null

renderPosts()

postForm.addEventListener("submit", function (event) {
    event.preventDefault()

    titleError.textContent = ""
    contentError.textContent = ""

    const title = titleInput.value.trim()
    const content = contentInput.value.trim()

    let isValid = true

    if (title === "") {
        titleError.textContent = "Please enter a title"
        isValid = false
    }

    if (content === "") {
        contentError.textContent = "Please enter some content"
        isValid = false
    }

    if (!isValid) {
        return
    }

    if (editPostId) {
        posts = posts.map(post => {
            if (post.id === editPostId) {
                return {
                    ...post,
                    title: title,
                    content: content
                }
            }
            return post
        })

        editPostId = null
    } else {
        const newPost = {
            id: Date.now(),
            title: title,
            content: content,
            timestamp: new Date().toLocaleString()
        }

        posts.push(newPost)
    }

    savePosts()
    renderPosts()
    postForm.reset()
})

function renderPosts() {
    postsContainer.innerHTML = ""

    posts.forEach(post => {
        const postDiv = document.createElement("div")

        postDiv.classList.add("post")

        postDiv.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>
            <small>${post.timestamp}</small>
            <br><br>
            <button class="edit-btn" onclick="editPost(${post.id})">
                Edit
            </button>
            <button class="delete-btn" onclick="deletePost(${post.id})">
                Delete
            </button>
        `

        postsContainer.appendChild(postDiv)
    })
}

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts))
}

function deletePost(id) {
    posts = posts.filter(post => post.id !== id)

    savePosts()
    renderPosts()
}

function editPost(id) {
    const selectedPost = posts.find(post => post.id === id)

    titleInput.value = selectedPost.title
    contentInput.value = selectedPost.content

    editPostId = id
}
// Check that the script loaded
console.log("Blog app loaded successfully")

// Show all current posts
console.log("Current posts:", posts)

// Check what is stored in localStorage
console.log(
    "Posts in localStorage:",
    JSON.parse(localStorage.getItem("posts"))
)