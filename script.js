const promptContainer = document.getElementById('prompt-container');
const categoryImages = {
  "situation": document.getElementById('situation_img'),
  "object": document.getElementById('object_img'),
  "place": document.getElementById('place_img'),
  "character": document.getElementById('character_img'),
};
const categoryTexts = {
  "situation": document.getElementById('fantasy-text'),
  "object": document.getElementById('sci-fi-text'),
  "mystery": document.getElementById('mystery-text'),
  "realistic-fiction": document.getElementById('realistic-fiction-text'),
};
const generateButton = document.getElementById('generate-button');

const categories = {
  "situation": [
    "A magical creature disguised as a human walks into a bustling marketplace.",
    "A young apprentice discovers a hidden room filled with ancient artifacts.",
    // Add more fantasy prompts here (at least 10)
  ],
  "object": [
    "A lone astronaut wakes up on a deserted spaceship with no memory of how they got there.",
    "In a future where robots rule the world, a group of humans fights for their freedom.",
    // Add more sci-fi prompts here (at least 10)
  ],
  "place": [
    "A detective investigates a series of strange murders that seem to defy explanation.",
    "A group of friends receives a mysterious invitation to a secluded mansion.",
    // Add more mystery prompts here (at least 10)
  ],
  "character": [
    "A teenager struggles to balance schoolwork with a demanding part-time job.",
    "A family grapples with the loss of a loved one.",
    // Add more realistic fiction prompts here (at least 10)
  ]
};

function getRandomPrompt(category) {
  return categories[category][Math.floor(Math.random() * categories[category].length)];
}

function displayPrompts() {
  for (const category in categories) {
    const promptText = getRandomPrompt(category);
    console.log(category+' <> '+promptText);
    categoryImages[category].src = 'images/'+category.toLowerCase()+'_'+(Math.floor(Math.random() * 12) + 1)+'.jpg'; 
    //`images/${category.toLowerCase()}/${Math.floor(Math.random() * 12) + 1}.jpg`; // Adjust path based on your image structure
    console.log(categoryImages[category].src);
    //categoryTexts[category].textContent = promptText;
  }
  promptContainer.classList.remove('hidden'); // Add this class in CSS to hide the container initially
}

generateButton.addEventListener('click', displayPrompts);
