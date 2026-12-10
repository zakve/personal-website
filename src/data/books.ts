export type Book = {
  title: string;
  author: string;
  // Year you finished it. Leave out if unknown.
  year?: number;
  // 1 to 5, same scale as Goodreads.
  rating?: number;
  href?: string;
  sample?: boolean;
};

// Books from the Goodreads "read" shelf: the ones with a finish date or a rating first,
// then the rest in the order of the Goodreads export. Subtitles and series names are left out.
export const books: Book[] = [
  { title: "12 Rules for Life", author: "Jordan B. Peterson", year: 2026 },
  { title: "Dominika na cestě do Kyrgyzstánu", author: "Dominika Gawliczková", year: 2025, rating: 3 },
  { title: "The Secret", author: "Rhonda Byrne", rating: 2 },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", rating: 4 },
  { title: "Start with Why", author: "Simon Sinek", rating: 5 },
  { title: "Atomic Habits", author: "James Clear", rating: 5 },
  { title: "Elon Musk", author: "Ashlee Vance", rating: 4 },
  { title: "The Four Agreements", author: "Miguel Ruiz", rating: 4 },
  { title: "Jak se stát moderním samurajem", author: "Antony Cummins" },
  { title: "Mnich, který prodal své ferrari", author: "Robin Sharma" },
  { title: "Cirkadiánní kód", author: "Satchin Panda" },
  { title: "Proč spíme", author: "Matthew P. Walker" },
  { title: "Houževnatost", author: "Angela Duckworth" },
  { title: "Síla jednoduchosti", author: "Leo Babauta" },
  { title: "World of Warcraft Chronicle: Volume 1", author: "Blizzard Entertainment" },
  { title: "Lord of the Clans", author: "Christie Golden" },
  { title: "Jak se zbavit starostí a začít žít", author: "Dale Carnegie" },
  { title: "Arthas: Rise of the Lich King", author: "Christie Golden" },
  { title: "Tides of Darkness", author: "Aaron Rosenberg" },
  { title: "Rise of the Horde", author: "Christie Golden" },
  { title: "Poslední přání", author: "Andrzej Sapkowski" },
  { title: "Prázdniny v Česku", author: "Ladislav Zibura" },
  { title: "Prázdniny v Evropě", author: "Ladislav Zibura" },
  { title: "Pěšky mezi buddhisty a komunisty", author: "Ladislav Zibura" },
  { title: "Už nikdy pěšky po Arménii a Gruzii", author: "Ladislav Zibura" },
  { title: "The 5 AM Club", author: "Robin Sharma" },
];
