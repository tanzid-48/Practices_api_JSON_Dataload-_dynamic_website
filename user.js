 const loadUser = () =>{

    const url ="https://jsonplaceholder.typicode.com/users"
    fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data); 
        displayUser(data) 
    })
   const displayUser = (users) =>{

     // 1 get the container and empty that 
        const userContainer = document.getElementById('user-container')
        userContainer.innerHTML = "";

     
    // 2. create element 
    users.forEach(user => {

    const userCard = document.createElement("div")
    userCard.innerHTML = `
     <div class="user-card">
      <p>ID: ${user.id}</p>
      <h4>Name: ${user.name}</h4>
      <p>Email: ${user.email}</p>
      <h5>Username: ${user.username}</h5>
      <p>City: ${user.address.city}</p>
      <p>Street: ${user.address.street}</p>
      <p>Zipcode: ${user.address.zipcode}</p>
    </div>

    `;

 userContainer.append(userCard);

  });
   


   }
 }

//  loadUser();