    function fetchBooks() {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(data => {
          const list = document.getElementById("booksList");
          list.innerHTML = "";

          data.slice(0, 5).forEach(book => {
            const li = document.createElement("li");
            li.textContent = book.title;
            list.appendChild(li);
          });
        })
        .catch(error => {
          console.log("Error fetching books:", error);
        });
    }
  