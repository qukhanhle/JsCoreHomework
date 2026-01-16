class Post {
    constructor(id, title, body, userId) {
        this.id = id;
        this.title = title;
        this.body = body;
        this.userId = userId;
    }
}

const postList = [];

fetch("https://dummyjson.com/posts")
    .then(response => response.json())
    .then(data => {
        data.posts.forEach(p => {
            const post = new Post(
                p.id,
                p.title,
                p.body,
                p.userId
            );
            postList.push(post);
        });

        renderTable(postList);
    });

function renderTable(list) {
    const tbody = document.querySelector("#postTable tbody");
    tbody.innerHTML = "";

    list.forEach(p => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.title}</td>
            <td>${p.body}</td>
            <td>${p.userId}</td>
        `;

        tbody.appendChild(tr);
    });
}
