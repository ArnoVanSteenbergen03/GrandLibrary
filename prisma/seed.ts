import { PrismaClient, UserRole } from "../src/app/_generated/prisma/index.js";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  const hashedPassword1 = await bcrypt.hash("password123", 10);
  const hashedPassword2 = await bcrypt.hash("staffpass456", 10);

  const student = await prisma.user.upsert({
    where: { email: "student@example.com" },
    update: {},
    create: {
      email: "student@example.com",
      hashedPassword: hashedPassword1,
      name: "John Doe",
      role: UserRole.STUDENT,
    },
  });

  const staff = await prisma.user.upsert({
    where: { email: "staff@example.com" },
    update: {},
    create: {
      email: "staff@example.com",
      hashedPassword: hashedPassword2,
      name: "Jane Smith",
      role: UserRole.STAFF,
    },
  });

  console.log("Created users:", { student, staff });

  const publisher1 = await prisma.publisher.upsert({
    where: { name: "Penguin Random House" },
    update: {},
    create: {
      name: "Penguin Random House",
      address: "New York, NY",
      website: "https://www.penguinrandomhouse.com",
    },
  });

  const publisher2 = await prisma.publisher.upsert({
    where: { name: "HarperCollins" },
    update: {},
    create: {
      name: "HarperCollins",
      address: "New York, NY",
      website: "https://www.harpercollins.com",
    },
  });

  console.log("Created publishers:", { publisher1, publisher2 });

  const georgeOrwell = await prisma.author.create({
    data: {
      name: "George Orwell",
      biography: "English novelist and essayist, journalist and critic, best known for Animal Farm and 1984",
      birthYear: 1903,
    },
  });

  const janeAusten = await prisma.author.create({
    data: {
      name: "Jane Austen",
      biography: "English novelist known primarily for her six major novels which critique the British landed gentry",
      birthYear: 1775,
    },
  });

  const fScottFitzgerald = await prisma.author.create({
    data: {
      name: "F. Scott Fitzgerald",
      biography: "American novelist and short story writer, regarded as one of the greatest American writers of the 20th century",
      birthYear: 1896,
    },
  });

  const harperLee = await prisma.author.create({
    data: {
      name: "Harper Lee",
      biography: "American novelist best known for To Kill a Mockingbird, which won the Pulitzer Prize",
      birthYear: 1926,
    },
  });

  const jrrTolkien = await prisma.author.create({
    data: {
      name: "J.R.R. Tolkien",
      biography: "English writer, poet, and philologist, best known as the author of The Hobbit and The Lord of the Rings",
      birthYear: 1892,
    },
  });

  const jkRowling = await prisma.author.create({
    data: {
      name: "J.K. Rowling",
      biography: "British author, best known for the Harry Potter fantasy series",
      birthYear: 1965,
    },
  });

  const stephenKing = await prisma.author.create({
    data: {
      name: "Stephen King",
      biography: "American author of horror, supernatural fiction, suspense, crime, and fantasy novels",
      birthYear: 1947,
    },
  });

  const agathaChristi = await prisma.author.create({
    data: {
      name: "Agatha Christie",
      biography: "English writer known for her detective novels, especially featuring Hercule Poirot and Miss Marple",
      birthYear: 1890,
    },
  });

  const margaretAtwood = await prisma.author.create({
    data: {
      name: "Margaret Atwood",
      biography: "Canadian poet, novelist, and literary critic, best known for The Handmaid's Tale",
      birthYear: 1939,
    },
  });

  const ernestHemingway = await prisma.author.create({
    data: {
      name: "Ernest Hemingway",
      biography: "American novelist, short-story writer, and journalist, winner of the Nobel Prize in Literature",
      birthYear: 1899,
    },
  });

  const charlotteBronte = await prisma.author.create({
    data: {
      name: "Charlotte Brontë",
      biography: "English novelist and poet, best known for Jane Eyre",
      birthYear: 1816,
    },
  });

  const markTwain = await prisma.author.create({
    data: {
      name: "Mark Twain",
      biography: "American writer, humorist, and lecturer, known as the 'father of American literature'",
      birthYear: 1835,
    },
  });

  const oscarWilde = await prisma.author.create({
    data: {
      name: "Oscar Wilde",
      biography: "Irish poet and playwright, known for his wit and flamboyant style",
      birthYear: 1854,
    },
  });

  const rayBradbury = await prisma.author.create({
    data: {
      name: "Ray Bradbury",
      biography: "American author and screenwriter, one of the most celebrated 20th-century American writers",
      birthYear: 1920,
    },
  });

  const aldousHuxley = await prisma.author.create({
    data: {
      name: "Aldous Huxley",
      biography: "English writer and philosopher, best known for his novel Brave New World",
      birthYear: 1894,
    },
  });

  console.log("Created authors");

  const genre1 = await prisma.genre.upsert({
    where: { name: "Fiction" },
    update: {},
    create: {
      name: "Fiction",
      description: "Literary works based on imagination",
    },
  });

  const genre2 = await prisma.genre.upsert({
    where: { name: "Classic" },
    update: {},
    create: {
      name: "Classic",
      description: "Timeless literary works",
    },
  });

  const genre3 = await prisma.genre.upsert({
    where: { name: "Dystopian" },
    update: {},
    create: {
      name: "Dystopian",
      description: "Fiction set in an imagined world with great suffering",
    },
  });

  const genre4 = await prisma.genre.upsert({
    where: { name: "Romance" },
    update: {},
    create: {
      name: "Romance",
      description: "Fiction focusing on romantic relationships",
    },
  });

  console.log("Created genres:", { genre1, genre2, genre3, genre4 });

  const book1 = await prisma.book.upsert({
    where: { isbn: "978-0451524935" },
    update: {},
    create: {
      title: "1984",
      description:
        "A dystopian social science fiction novel and cautionary tale about totalitarian government and the dangers of surveillance",
      pageCount: 328,
      firstPublishedYear: 1949,
      isbn: "978-0451524935",
      availableCopies: 3,
      totalCopies: 3,
      coverImageUrl:
        "https://covers.openlibrary.org/b/isbn/978-0451524935-L.jpg",
      publisherId: publisher1.id,
      authors: {
        create: [{ authorId: georgeOrwell.id }],
      },
      genres: {
        create: [
          { genreId: genre1.id },
          { genreId: genre2.id },
          { genreId: genre3.id },
        ],
      },
    },
  });

  const book2 = await prisma.book.upsert({
    where: { isbn: "978-0141439518" },
    update: {},
    create: {
      title: "Pride and Prejudice",
      description: "A romantic novel of manners that critiques the British landed gentry and follows Elizabeth Bennet as she deals with issues of marriage, morality, and misconceptions",
      pageCount: 432,
      firstPublishedYear: 1813,
      isbn: "978-0141439518",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl:
        "https://covers.openlibrary.org/b/isbn/978-0141439518-L.jpg",
      publisherId: publisher1.id,
      authors: {
        create: [{ authorId: janeAusten.id }],
      },
      genres: {
        create: [
          { genreId: genre1.id },
          { genreId: genre2.id },
          { genreId: genre4.id },
        ],
      },
    },
  });

  const book3 = await prisma.book.upsert({
    where: { isbn: "978-0743273565" },
    update: {},
    create: {
      title: "The Great Gatsby",
      description: "A story of decadence and excess in the Jazz Age, chronicling the mysterious millionaire Jay Gatsby and his obsession with Daisy Buchanan",
      pageCount: 180,
      firstPublishedYear: 1925,
      isbn: "978-0743273565",
      availableCopies: 4,
      totalCopies: 4,
      coverImageUrl:
        "https://covers.openlibrary.org/b/isbn/978-0743273565-L.jpg",
      publisherId: publisher2.id,
      authors: {
        create: [{ authorId: fScottFitzgerald.id }],
      },
      genres: {
        create: [{ genreId: genre1.id }, { genreId: genre2.id }],
      },
    },
  });

  const book4 = await prisma.book.upsert({
    where: { isbn: "978-0060935467" },
    update: {},
    create: {
      title: "To Kill a Mockingbird",
      description: "A gripping tale of racial injustice and childhood innocence in the American South during the 1930s",
      pageCount: 324,
      firstPublishedYear: 1960,
      isbn: "978-0060935467",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0060935467-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: harperLee.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book5 = await prisma.book.upsert({
    where: { isbn: "978-0544003415" },
    update: {},
    create: {
      title: "The Lord of the Rings",
      description: "An epic high-fantasy novel following the quest to destroy the One Ring and save Middle-earth from the Dark Lord Sauron",
      pageCount: 1178,
      firstPublishedYear: 1954,
      isbn: "978-0544003415",
      availableCopies: 3,
      totalCopies: 3,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0544003415-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: jrrTolkien.id }] },
      genres: { create: [{ genreId: genre1.id }] },
    },
  });

  const book6 = await prisma.book.upsert({
    where: { isbn: "978-0545010221" },
    update: {},
    create: {
      title: "Harry Potter and the Deathly Hallows",
      description: "The final adventure of Harry Potter as he seeks to destroy Voldemort's Horcruxes and defeat the Dark Lord once and for all",
      pageCount: 607,
      firstPublishedYear: 2007,
      isbn: "978-0545010221",
      availableCopies: 5,
      totalCopies: 5,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0545010221-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: jkRowling.id }] },
      genres: { create: [{ genreId: genre1.id }] },
    },
  });

  const book7 = await prisma.book.upsert({
    where: { isbn: "978-0307588371" },
    update: {},
    create: {
      title: "The Shining",
      description: "A horror masterpiece about a family's winter caretaking job at the isolated Overlook Hotel that descends into madness",
      pageCount: 447,
      firstPublishedYear: 1977,
      isbn: "978-0307588371",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0307588371-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: stephenKing.id }] },
      genres: { create: [{ genreId: genre1.id }] },
    },
  });

  const book8 = await prisma.book.upsert({
    where: { isbn: "978-0062073488" },
    update: {},
    create: {
      title: "Murder on the Orient Express",
      description: "Hercule Poirot investigates a murder on a snowbound train where every passenger is a suspect",
      pageCount: 256,
      firstPublishedYear: 1934,
      isbn: "978-0062073488",
      availableCopies: 3,
      totalCopies: 3,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0062073488-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: agathaChristi.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book9 = await prisma.book.upsert({
    where: { isbn: "978-0385490818" },
    update: {},
    create: {
      title: "The Handmaid's Tale",
      description: "A dystopian novel set in a totalitarian society where women are subjugated and forced into reproductive servitude",
      pageCount: 311,
      firstPublishedYear: 1985,
      isbn: "978-0385490818",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0385490818-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: margaretAtwood.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre3.id }] },
    },
  });

  const book10 = await prisma.book.upsert({
    where: { isbn: "978-0684801223" },
    update: {},
    create: {
      title: "The Old Man and the Sea",
      description: "A short novel about an aging Cuban fisherman's epic struggle with a giant marlin",
      pageCount: 127,
      firstPublishedYear: 1952,
      isbn: "978-0684801223",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0684801223-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: ernestHemingway.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book11 = await prisma.book.upsert({
    where: { isbn: "978-0141441146" },
    update: {},
    create: {
      title: "Jane Eyre",
      description: "A coming-of-age story following orphan Jane Eyre as she becomes a governess and falls in love with her employer, Mr. Rochester",
      pageCount: 532,
      firstPublishedYear: 1847,
      isbn: "978-0141441146",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0141441146-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: charlotteBronte.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }, { genreId: genre4.id }] },
    },
  });

  const book12 = await prisma.book.upsert({
    where: { isbn: "978-0486280615" },
    update: {},
    create: {
      title: "The Adventures of Huckleberry Finn",
      description: "A young boy's journey down the Mississippi River with an escaped slave, exploring themes of freedom and morality",
      pageCount: 366,
      firstPublishedYear: 1884,
      isbn: "978-0486280615",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0486280615-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: markTwain.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book13 = await prisma.book.upsert({
    where: { isbn: "978-0141439594" },
    update: {},
    create: {
      title: "The Picture of Dorian Gray",
      description: "A philosophical novel about a young man who sells his soul for eternal youth and beauty",
      pageCount: 254,
      firstPublishedYear: 1890,
      isbn: "978-0141439594",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0141439594-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: oscarWilde.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book14 = await prisma.book.upsert({
    where: { isbn: "978-1451673319" },
    update: {},
    create: {
      title: "Fahrenheit 451",
      description: "A dystopian novel about a future society where books are banned and 'firemen' burn any that are found",
      pageCount: 249,
      firstPublishedYear: 1953,
      isbn: "978-1451673319",
      availableCopies: 3,
      totalCopies: 3,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-1451673319-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: rayBradbury.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre3.id }] },
    },
  });

  const book15 = await prisma.book.upsert({
    where: { isbn: "978-0060850524" },
    update: {},
    create: {
      title: "Brave New World",
      description: "A dystopian novel set in a futuristic World State where citizens are genetically modified and conditioned for predetermined roles",
      pageCount: 268,
      firstPublishedYear: 1932,
      isbn: "978-0060850524",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0060850524-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: aldousHuxley.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre3.id }] },
    },
  });

  const book16 = await prisma.book.upsert({
    where: { isbn: "978-0547928227" },
    update: {},
    create: {
      title: "The Hobbit",
      description: "The prequel to The Lord of the Rings, following Bilbo Baggins on an unexpected adventure with dwarves and a dragon",
      pageCount: 310,
      firstPublishedYear: 1937,
      isbn: "978-0547928227",
      availableCopies: 4,
      totalCopies: 4,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0547928227-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: jrrTolkien.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book17 = await prisma.book.upsert({
    where: { isbn: "978-0439023481" },
    update: {},
    create: {
      title: "Harry Potter and the Sorcerer's Stone",
      description: "The first book in the Harry Potter series, introducing the young wizard as he discovers his magical heritage",
      pageCount: 309,
      firstPublishedYear: 1997,
      isbn: "978-0439023481",
      availableCopies: 5,
      totalCopies: 5,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0439023481-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: jkRowling.id }] },
      genres: { create: [{ genreId: genre1.id }] },
    },
  });

  const book18 = await prisma.book.upsert({
    where: { isbn: "978-0385121675" },
    update: {},
    create: {
      title: "The Stand",
      description: "A post-apocalyptic horror/fantasy novel about survivors of a deadly plague and the battle between good and evil",
      pageCount: 1153,
      firstPublishedYear: 1978,
      isbn: "978-0385121675",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0385121675-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: stephenKing.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre3.id }] },
    },
  });

  const book19 = await prisma.book.upsert({
    where: { isbn: "978-0062073556" },
    update: {},
    create: {
      title: "And Then There Were None",
      description: "Ten strangers are invited to an island where they are accused of past crimes and murdered one by one",
      pageCount: 272,
      firstPublishedYear: 1939,
      isbn: "978-0062073556",
      availableCopies: 3,
      totalCopies: 3,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0062073556-L.jpg",
      publisherId: publisher2.id,
      authors: { create: [{ authorId: agathaChristi.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  const book20 = await prisma.book.upsert({
    where: { isbn: "978-0141199078" },
    update: {},
    create: {
      title: "Emma",
      description: "A comedy of manners about a well-meaning but often misguided young woman who loves to matchmake",
      pageCount: 474,
      firstPublishedYear: 1815,
      isbn: "978-0141199078",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0141199078-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: janeAusten.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }, { genreId: genre4.id }] },
    },
  });

  const book21 = await prisma.book.upsert({
    where: { isbn: "978-0684803357" },
    update: {},
    create: {
      title: "A Farewell to Arms",
      description: "A semi-autobiographical novel about an American ambulance driver in Italy during World War I and his romance with a British nurse",
      pageCount: 332,
      firstPublishedYear: 1929,
      isbn: "978-0684803357",
      availableCopies: 2,
      totalCopies: 2,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0684803357-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: ernestHemingway.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }, { genreId: genre4.id }] },
    },
  });

  const book22 = await prisma.book.upsert({
    where: { isbn: "978-0385490412" },
    update: {},
    create: {
      title: "Cat's Eye",
      description: "A haunting novel about memory, time, and the complex relationships between women, told through a painter's retrospective",
      pageCount: 462,
      firstPublishedYear: 1988,
      isbn: "978-0385490412",
      availableCopies: 1,
      totalCopies: 1,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0385490412-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: margaretAtwood.id }] },
      genres: { create: [{ genreId: genre1.id }] },
    },
  });

  const book23 = await prisma.book.upsert({
    where: { isbn: "978-0553213119" },
    update: {},
    create: {
      title: "Animal Farm",
      description: "An allegorical novella about a group of farm animals who rebel against their human farmer, mirroring events leading up to the Russian Revolution",
      pageCount: 112,
      firstPublishedYear: 1945,
      isbn: "978-0553213119",
      availableCopies: 3,
      totalCopies: 3,
      coverImageUrl: "https://covers.openlibrary.org/b/isbn/978-0553213119-L.jpg",
      publisherId: publisher1.id,
      authors: { create: [{ authorId: georgeOrwell.id }] },
      genres: { create: [{ genreId: genre1.id }, { genreId: genre2.id }] },
    },
  });

  console.log("Created 23 books successfully!");

  const existingRating1 = await prisma.rating.findFirst({
    where: { userId: student.id, bookId: book1.id },
  });
  if (!existingRating1) {
    await prisma.rating.create({
      data: {
        rating: 5,
        review: 'A masterpiece of dystopian fiction!',
        userId: student.id,
        bookId: book1.id,
      },
    });
  }

  const existingRating2 = await prisma.rating.findFirst({
    where: { userId: staff.id, bookId: book2.id },
  });
  if (!existingRating2) {
    await prisma.rating.create({
      data: {
        rating: 4,
        review: 'Witty and charming, a delightful read.',
        userId: staff.id,
        bookId: book2.id,
      },
    });
  }

  console.log("Created ratings");

  const existingWishlist = await prisma.wishlistItem.findFirst({
    where: { userId: student.id, bookId: book3.id },
  });
  if (!existingWishlist) {
    await prisma.wishlistItem.create({
      data: {
        userId: student.id,
        bookId: book3.id,
      },
    });
  }

  console.log("Created wishlist items");

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
