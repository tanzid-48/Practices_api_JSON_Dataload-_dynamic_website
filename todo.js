const loadTodo = () => {
    const url = "https://jsonplaceholder.typicode.com/todos"
    fetch(url)
        .then(res => res.json())
        .then(data => {
            // console.log(data);
            displayTodo(data);
        })

    const displayTodo = (elements) => {
        // 1.get the container and clear it
        const todoContainer = document.getElementById('todo-container');
        todoContainer.innerHTML = "";

        //  cerate Element 

        elements.forEach((todo) => {
            // console.log(todo);

            const todoCard = document.createElement("div")
            todoCard.innerHTML = `
            <div class = "todo-card">
            <h4>${todo.title}</h4>
            <p>${todo.completed === true ? `<i class="fa-solid fa-square-check"></i> ` : `<i class="fa-regular fa-square-check"></i>`}  </p>
            
            </div>
          `;

          todoContainer.append(todoCard);





        });
    };



}



//  loadTodo()