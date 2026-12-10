const baseURL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Fetch all books and use filter() to keep only the Fantasy books
 async function filterBooks(name){
   const res = await fetch(baseURL);

   if(!res.ok){
     throw new Error("request failed")
   }

   const data = await res.json();
   return data[name];
 }

 async function filter(){
   try{
     const books = await filterBooks("books");
     const fantasy = books.filter((book) => book.genre === "Fantasy");
     console.log("Fantasy books:");
     fantasy.forEach((book) => console.log(`-${book.title} (${book.rating})`),)
   }
   catch(error){
     console.error("Unable to retrieve", error.message);
   }
 }
 filter();

// TODO: Use sort() to order the books by rating, highest first

async function getData() {
  const res = await fetch(baseURL);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return await res.json();
}

 async function sortBooks() {
   try {
     const data = await getData();
     const books = data.books;

     const booksRating = [...books].sort((a, b) => b.rating - a.rating);

     console.log("Books by highest rating to lowest:");
     booksRating.forEach((book) => {
       console.log(`- ${book.title} (${book.rating})`);
     });
   } catch (error) {
     console.error("Something went wrong:", error.message);
   }
 }
 sortBooks();

// TODO: Use find() to get the first book published before 1950

 async function findBook() {
   try {
     const data = await getData();
     const books = data.books;

     const oldBook = books.find((book) => book.year < 1950);

     if (oldBook) {
       console.log("First book published before 1950:");
       console.log(`- ${oldBook.title} (${oldBook.year})`);
     } else {
       console.log("No books were published before 1950.");
     }
   } catch (error) {
     console.error("Something went wrong:", error.message);
   }
 }
 findBook();

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place

 async function average(){
   try{
     const data = await getData();
     const books = data.books;

     const totalPages = books.reduce((total, book) => total + book.pages, 0);
     const averagePages = Math.round((totalPages / books.length) * 10) / 10;
     console.log(`Average number of pages: ${averagePages}`);
   }
   catch (error) {
     console.error("Something went wrong:", error.message);
   }
 }
 average();

// TODO: Fetch the authors and add an authorName property to each book using its authorId

 async function authorName(){
   try{
     const data = await getData();
     const books = data.books;
     const authors = data.authors;

     const bookAuthors = books.map((book) => {
       const author = authors.find((item) => item.id === book.authorId);
       return { ...book, authorName: author ? author.name : "Unknown author" };
     });
     console.log("Books with authorName:", bookAuthors);
   }
   catch (error) {
     console.error("Something went wrong:", error.message);
   }
 }
 authorName();

//  TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote

 async function AuthorbyId(){
   try{
     const data = await getData();
     const books = data.books;
     const authors = data.authors;

     const author6 = authors.find((author) => author.id === 6);
     if (!author6) {
       throw new Error("No author with id 6");
     }
     const author6Books = books.filter((book) => book.authorId === author6.id);
     console.log(`Books written by ${author6.name}:`);
     author6Books.forEach((book) => console.log(`- ${book.title}`));
   }
   catch (error) {
     console.error("Something went wrong:", error.message);
   }
 }
 AuthorbyId();

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed

async function LoansbymemberId1(){
  try{
    const data = await getData();
    const loans = data.loans;

    const member1Loans = loans.filter((loan) => loan.memberId === 1);
    console.log(`Member 1 has borrowed ${member1Loans.length} book(s)`);
  }
  catch (error) {
    console.error("Something went wrong:", error.message);
  }
}
LoansbymemberId1();

