function loadData() {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(data => {
            let output = "";
            data.slice(0, 5).forEach(post => {
                output += `
                    <div class="post-box">
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                    </div>
                `;
            });

            document.getElementById("output").innerHTML = output;
        })
        .catch(error => {
            document.getElementById("output").innerHTML = "Error loading data!";
            console.error(error);
        });
}
