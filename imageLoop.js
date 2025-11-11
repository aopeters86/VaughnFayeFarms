// import { images } from 'images';
// document.getElementById('about_image').src = aboutPageImage;



// const imageArray = []
// loopThroughImagesFolder()


// function loopThroughImagesFolder() {
//     //maybe a while loop for infinite loop

// for (let i = 0; i < images.length; i++) {
// setTimeout(() => {
//  imageArray.push(images[i]);
// }, 10000);
// // imageArray.push(images[i]);
// about_image.src = images[i];
// console.log(i);
// }



// }

// imageLoop.js

// 1. Define your image sources directly in this file
const images = [
    'images/backGroundFB.jpg', // Make sure these paths are correct
    'images/famFB.jpg',
    'images/farmerFam.jpg',
    'images/farmerJeffroResizedAI.jpeg',
    'images/morningGlory.jpg',
    'images/newLandingPic.png',
    // 'images\useMePic.png'

    // ... add every picture you want to cycle through
];

// Define a variable for the default image path (optional)
const aboutPageImage = images.length > 0 ? images[0] : null;

// 2. Use DOMContentLoaded to ensure the element exists before we try to access it
document.addEventListener('DOMContentLoaded', () => {
    const aboutImageElement = document.getElementById('about_image');

    if (!aboutImageElement) {
        console.error("Error: Element with id 'about_image' not found.");
        return; 
    }

    // Set the initial image source
    if (aboutPageImage) {
        aboutImageElement.src = aboutPageImage;
    }

    let currentIndex = 0;
    const displayDuration = 5000; // Change image every 5 seconds (5000 milliseconds)

    function startImageLoop() {
        setInterval(() => {
            if (images.length > 0) {
                aboutImageElement.src = images[currentIndex];
                console.log(`Displaying image index: ${currentIndex}`);

                currentIndex++;

                if (currentIndex >= images.length) {
                    currentIndex = 0;
                }
            }
        }, displayDuration);
    }

    // Start the looping process
    startImageLoop();
});
