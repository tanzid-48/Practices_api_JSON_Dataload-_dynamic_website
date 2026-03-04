const getPhoto =() =>{
  const url = "https://jsonplaceholder.typicode.com/photos"

  fetch(url)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    displayPhotos(data);
  });
}

const displayPhotos =(photos) =>{
    photos.forEach(element => {
        console.log(element);
        
    });

}