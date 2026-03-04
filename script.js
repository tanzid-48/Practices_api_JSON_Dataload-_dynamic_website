// console.log("Hello, World!");

// let person = {
//     name: "tanzid",
//     age: 22,
//     city: "Dhaka",
//     isRice: false,
//     hobbies: ["coding", "gaming", "traveling"],
//     money: 1000
// }

// console.log( person, typeof person);


// // JSON.stringify() - JavaScript Object to JSON String

// let personJSON = JSON.stringify(person);
// console.log( personJSON, typeof personJSON );


// // JSON.parse() - JSON String to JavaScript Object

// let personObj = JSON.parse(personJSON);
// console.log( personObj, typeof personObj );

const loadData = () => {

    fetch('https://jsonplaceholder.typicode.com/todos/1')


        .then(response => response.json())
        .then(data => console.log(data))
}


const getPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts"

    fetch(url)

        .then(res => res.json())
        .then(data => {
            //   console.log(data)
            displayPost(data)
        })
}


const displayPost = (posts) => {

    //   1.get the Container
    let postContainer = document.getElementById('post-container');
    postContainer.innerHTML = "";

    posts.forEach(post => {

        // 2. create Html Li

        const li = document.createElement("li")
        li.innerText = post.title

        // append into container

        postContainer.appendChild(li);



    });
}


