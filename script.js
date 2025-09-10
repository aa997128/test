    const dogImage = document.getElementById('dogImage');
const newDogBtn = document.getElementById('newDogBtn');

function fetchRandomDog() {
  fetch('https://dog.ceo/api/breeds/image/random')
    .then(response => response.json())
    .then(data => {
      dogImage.src = data.message;
    })
    .catch(error => {
      console.error("Error fetching dog image:", error);
      dogImage.alt = "Failed to load image.";
    });
}


fetchRandomDog();

newDogBtn.addEventListener('click', fetchRandomDog);



