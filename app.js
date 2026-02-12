let btn = document.querySelector("#new-quote");
let quote = document.querySelector(".quote");
let author = document.querySelector(".author");

const quotes = [
  {
    quote: `"Believe you can and you're halfway there."`,
    author: `Theodore Roosevelt`,
  },
  {
    quote: `"If you can dream it, you can do it." `,
    author: `Walt Disney
`,
  },
  {
    quote: `"Opportunities don't happen, you create them."`,
    author: `Chris Grosser`,
  },
  {
    quote: `"The only impossible journey is the one you never begin."`,
    author: `ony Robbins
`,
  },
  {
    quote: `"It always seems impossible until it's done."`,
    author: `Nelson Mandela
`,
  },
  {
    quote: `"If you're going through hell, keep going."`,
    author: `Winston Churchill
`,
  },
  {
    quote: `"Success is not final, failure is not fatal: it is the courage to continue that counts."`,
    author: `Winston Churchill 
`,
  },
  {
    quote: `"I didn't get there by wishing for it or hoping for it, but by working for it."`,
    author: `Estée Lauder`,
  },
  {
    quote: `"Start where you are. Use what you have. Do what you can."`,
    author: `Theodore Roosevelt
`,
  },
  {
    quote: `"The secret of getting ahead is getting started."`,
    author: ` Mark Twain`,
  },
  {
    quote: `"Don't stop when you're tired. Stop when you're done."`,
    author: `Unknown`,
  },
  {
    quote: `"Action is the foundational key to all success."`,
    author: `Pablo Picasso`,
  },
  {
    quote: `“The past is behind, learn from it. The future is ahead, prepare for it. The present is here, live it.”`,
    author: `Thomas S. Monson
`,
  },
  {
    quote: `“Sit in a room and read--and read and read. And read the right books by the right people. Your mind is brought onto that level, and you have a nice, mild, slow-burning rapture all the time.”`,
    author: `Joseph Campbell
`,
  },
  {
    quote: `“Be more concerned with your character than your reputation, because your character is what you really are, while your reputation is merely what others think you are.”`,
    author: `John Wooden`,
  },
  {
    quote: `“In dwelling, live close to the ground. In thinking, keep to the simple. In conflict, be fair and generous. In governing, don't try to control. In work, do what you enjoy. In family life, be completely present.”`,
    author: ` Lao Tzu`,
  },
];

btn.addEventListener("click", function () {
  let random = Math.floor(Math.random() * quotes.length);

  quote.innerText = quotes[random].quote;
  author.innerText = quotes[random].author;
});
