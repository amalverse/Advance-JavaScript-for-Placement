//Lazy Loading - a technique to defer the loading of non-critical resources at page load time.
//Instead, these resources are loaded when they are actually needed.
//This can improve initial load time and overall performance of web applications.

//Example: Lazy loading images as they come into the viewport using Intersection Observer API.

const API_url = "https://picsum.photos/v2/list?page=1&limit=100";
const imageContainer = document.getElementById("image-container");

// Function to create image elements
function createImageElement(src) {
  const img = document.createElement("img");
  img.setAttribute("data-src", src);
  img.classList.add("lazy");
  return img;
}

// Fetch images from the API
fetch(API_url)
  .then((response) => response.json())
  .then((data) => {
    data.forEach((imageData) => {
      const imgElement = createImageElement(imageData.download_url);
      imageContainer.appendChild(imgElement);
    });

    const lazyImages = document.querySelectorAll(".lazy");
    const lazyImageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const lazyImage = entry.target;
          lazyImage.src = lazyImage.dataset.src;
          lazyImage.classList.remove("lazy");
          lazyImageObserver.unobserve(lazyImage);
        }
      });
    });

    lazyImages.forEach((lazyImage) => {
      lazyImageObserver.observe(lazyImage);
    });
  })
  .catch((error) => {
    console.error("Error fetching images:", error);
  });
