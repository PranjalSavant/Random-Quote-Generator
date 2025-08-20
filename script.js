const quotes = [
  "The best way to predict the future is to create it. – Peter Drucker",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "Do what you can, with what you have, where you are. – Theodore Roosevelt",
  "Dream big and dare to fail. – Norman Vaughan",
  "It always seems impossible until it's done. – Nelson Mandela",
  "Happiness is not something ready made. It comes from your own actions. – Dalai Lama"
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[randomIndex];
}
