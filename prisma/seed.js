import { prisma } from "../src/config/db.js"

const creatorId = ""

const movies = [
  {
    title: "Inception",
    overview: "A skilled thief enters dreams to steal secrets but is given a chance at redemption through an impossible mission.",
    releaseYear: 2010,
    genre: ["Sci-Fi", "Action", "Thriller"],
    runtime: 148,
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    description: "Christopher Nolan's mind-bending science fiction masterpiece.",
    releaseDate: new Date("2010-07-16"),
    createdBy: creatorId,
  },

  {
    title: "Interstellar",
    overview: "A team of explorers travels through a wormhole in search of humanity's new home.",
    releaseYear: 2014,
    genre: ["Sci-Fi", "Adventure", "Drama"],
    runtime: 169,
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A visually stunning journey across space and time.",
    releaseDate: new Date("2014-11-07"),
    createdBy: creatorId,
  },

  {
    title: "The Dark Knight",
    overview: "Batman faces the Joker, a criminal mastermind determined to plunge Gotham into chaos.",
    releaseYear: 2008,
    genre: ["Action", "Crime", "Drama"],
    runtime: 152,
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "One of the greatest superhero films ever made.",
    releaseDate: new Date("2008-07-18"),
    createdBy: creatorId,
  },

  {
    title: "Avengers: Endgame",
    overview: "The Avengers unite for one final battle against Thanos.",
    releaseYear: 2019,
    genre: ["Action", "Adventure", "Sci-Fi"],
    runtime: 181,
    posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "The epic conclusion to the Infinity Saga.",
    releaseDate: new Date("2019-04-26"),
    createdBy: creatorId,
  },

  {
    title: "Spider-Man: No Way Home",
    overview: "Peter Parker seeks help from Doctor Strange after his identity becomes public.",
    releaseYear: 2021,
    genre: ["Action", "Adventure", "Fantasy"],
    runtime: 148,
    posterUrl: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description: "A multiverse adventure featuring beloved Spider-Man characters.",
    releaseDate: new Date("2021-12-17"),
    createdBy: creatorId,
  },

  {
    title: "Top Gun: Maverick",
    overview: "Pete Mitchell returns to train a new generation of elite pilots.",
    releaseYear: 2022,
    genre: ["Action", "Drama"],
    runtime: 131,
    posterUrl: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    description: "An exhilarating sequel to the classic Top Gun.",
    releaseDate: new Date("2022-05-27"),
    createdBy: creatorId,
  },

  {
    title: "Dune",
    overview: "Paul Atreides journeys to the most dangerous planet in the universe.",
    releaseYear: 2021,
    genre: ["Sci-Fi", "Adventure", "Drama"],
    runtime: 155,
    posterUrl: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "Denis Villeneuve's adaptation of Frank Herbert's novel.",
    releaseDate: new Date("2021-10-22"),
    createdBy: creatorId,
  },

  {
    title: "Oppenheimer",
    overview: "The story of J. Robert Oppenheimer and the development of the atomic bomb.",
    releaseYear: 2023,
    genre: ["Biography", "Drama", "History"],
    runtime: 180,
    posterUrl: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "Christopher Nolan's historical drama.",
    releaseDate: new Date("2023-07-21"),
    createdBy: creatorId,
  },

  {
    title: "The Batman",
    overview: "Bruce Wayne uncovers corruption in Gotham while hunting the Riddler.",
    releaseYear: 2022,
    genre: ["Action", "Crime", "Mystery"],
    runtime: 176,
    posterUrl: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "A darker detective-focused take on Batman.",
    releaseDate: new Date("2022-03-04"),
    createdBy: creatorId,
  },

  {
    title: "Everything Everywhere All at Once",
    overview: "A laundromat owner discovers she must connect with alternate versions of herself to save reality.",
    releaseYear: 2022,
    genre: ["Sci-Fi", "Comedy", "Adventure"],
    runtime: 139,
    posterUrl: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    description: "A wildly imaginative multiverse adventure.",
    releaseDate: new Date("2022-03-25"),
    createdBy: creatorId,
  },
];

const main = async () => {
      try {
            await prisma.movie.createMany({
            data: movies
      })
      } catch (error) {
            console.log ("Error creating movies:", error)
      } finally {
            await prisma.$disconnect()
      }
}

main()

