
const getPost2 = () => {


    fetch("https://jsonplaceholder.typicode.com/posts")

        .then(res => res.json())
        .then(data => {
            displayPost2(data);
        });

    const displayPost2 = (elements) => {

        // 1. get the element and empty Html container
        let postContainer = document.getElementById('post-container');
        postContainer.innerHTML = "";

        elements.forEach(element => {
            // 2.Create element 
            const cardPost = document.createElement("div")
            cardPost.innerHTML = `

             <div class="post-card">
        <h2>${element.title}</h2>
        <p>
        ${element.body}
        </p>
    </div>
   </div>
     `;
// 3.add the container
     postContainer.append(cardPost)

        });







    }




}

// click na korow daka jai

// getPost2(); 





