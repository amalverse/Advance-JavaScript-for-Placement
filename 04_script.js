// Improved lazy-loading demo script
// - Creates image cards from the Picsum API
// - Uses IntersectionObserver to set `src` from `data-src` when image comes into view
// - Adds a smooth reveal by toggling `loaded` class after image.onLoad
// - Provides a fallback for browsers without IntersectionObserver

const API_URL = "https://picsum.photos/v2/list?page=1&limit=100";
const container = document.getElementById("image-container");
const PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

function createImageCard(item) {
  const wrap = document.createElement("div");
  wrap.className = "card";

  const img = document.createElement("img");
  // Store the real URL in data-src. We keep a tiny placeholder as src so layout stays stable.
  // Append size hints to avoid extremely large images when possible.
  img.dataset.src = item.download_url + "?w=800";
  img.src = PLACEHOLDER;
  img.alt = item.author ? `Photo by ${item.author}` : "Random image";
  img.className = "lazy";

  const caption = document.createElement("div");
  caption.className = "caption";
  caption.textContent = `By ${item.author || "unknown"}`;

  wrap.appendChild(img);
  wrap.appendChild(caption);
  return wrap;
}

// Fetch images and append placeholders
fetch(API_URL)
  .then((r) => r.json())
  .then((data) => {
    data.forEach((item) => container.appendChild(createImageCard(item)));

    // After DOM insertion, select lazy images
    const lazyImages = document.querySelectorAll("img.lazy");

    // If IntersectionObserver is available, use it to lazy-load
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              // Start loading the real image
              img.src = img.dataset.src;
              // When the image finishes loading, reveal it
              img.onload = () => {
                img.classList.remove("lazy");
                img.classList.add("loaded");
                img.removeAttribute("data-src");
              };
              // Stop observing this image (we only need to load it once)
              observer.unobserve(img);
            }
          });
        },
        { rootMargin: "120px 0px" }
      ); // preload a bit before entering viewport

      lazyImages.forEach((img) => io.observe(img));
    } else {
      // Fallback: load all images immediately
      lazyImages.forEach((img) => {
        img.src = img.dataset.src;
        img.onload = () => img.classList.add("loaded");
      });
    }
  })
  .catch((err) => {
    console.error("Failed to fetch images:", err);
    container.innerHTML =
      "<p>Sorry — images could not be loaded. Check the console for details.</p>";
  });

// Note: as a progressive enhancement you can also add `loading="lazy"` to imgs,
// but this example purposefully demonstrates the IntersectionObserver approach
// so you can control preloading, transitions, and fallbacks consistently.
