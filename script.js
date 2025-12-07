fetch("https://jsonplaceholder.typicode.com/posts")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    const userPosts = data.filter(function (post) {
      return post.userId === 1;
    });
    const container = document.getElementById("posts");

    userPosts.forEach(function(post){
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <hr>
      `;

      container.appendChild(div);
    });

  })
  .catch(function(error){
    console.log("Error:", error);
  });