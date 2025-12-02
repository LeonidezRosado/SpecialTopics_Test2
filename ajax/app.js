// Default values
const defaultImage = "../Image/preacher.jpg";
const defaultQuote = "It is a man's own mind, not his enemy or foe, that lures him to evil wayss. - Gautama Buddha";

//adding an artificial delay function to simulate loading time
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


document.getElementById("generateBtn").addEventListener("click", () => {
  //getting the image and quote elements
  const posterImage = document.getElementById("posterImage");
  const posterQuote = document.getElementById("posterQuote");

  // TODO:
  // 1. Update status to "Loading poster..."
  document.getElementById("status").textContent = "Loading poster...";
  // 2. Fetch image from https://picsum.photos/800/400
  const imagePromise = fetch("https://picsum.photos/800/400")
    .then((res) => {
      //check if response is ok, if not, throw error
      if (!res.ok) {
        throw new Error("Image fetch failed");
      }
      return res.url; //return the image URL
    });
    // 3. Fetch quote from https://dummyjson.com/quotes/random
  const quotePromise = fetch("https://dummyjson.com/quotes/random")
    .then((res) => {
      //check if response is ok, if not, throw error
      if (!res.ok) {
        throw new Error("Quote fetch failed");
      }
      return res.json(); //return the JSON response
    })
    .then((data) => data.quote + " - " + data.author); //extract quote and author

    // 4. Update DOM with image + quote
  Promise.all([imagePromise, quotePromise, delay(3000)]) //adding a delay of 3 seconds to simulate loading time
    .then(([imageUrl, quoteText]) => {
      // Update DOM with fetched image and quote
      posterImage.src = imageUrl;
      posterQuote.textContent = quoteText;
      document.getElementById("status").textContent = "Poster loaded successfully!";
    }
    // 5. Handle failures with defaults
    ).catch(() => {
      posterImage.src = defaultImage;
      posterQuote.textContent = defaultQuote;
      document.getElementById("status").textContent = "Failed to load poster. Using default values.";
    });
});

//a live counter to show that the page is responsive
let counter = 0;
setInterval(() => {
  document.getElementById("counter").textContent = counter++;
}, 100);

// Bonus: Change background color button to show responsiveness asynchronous operations are happening
      document.getElementById("colorBtn").addEventListener("click", () => {
        document.body.style.backgroundColor =
          "#" + Math.floor(Math.random() * 16777215).toString(16);
      });
