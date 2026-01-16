fetch("https://dummyjson.com/posts")
    .then(response => response.json())
    .then(data => {
        const tbody = document.querySelector("#postTable tbody");

        data.posts.forEach(post => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.body}</td>
                <td>${post.userId}</td>
            `;

            tbody.appendChild(tr);
        });
    })
    .catch(err => {
        console.error("Lỗi fetch API:", err);
    });
