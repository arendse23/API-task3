// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function getBookSummaries() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const books = data.books;  

    const summaries = [];

    books.forEach((book) => {
      summaries.push({ title: book.title, genre: book.genre });
    });

    console.log(summaries);
    return summaries;
  } catch (error) {
    console.error("Could not fetch books:", error.message);
  }
}

getBookSummaries();

async function getMemberFullNames() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();


    const fullNames = data.members.map(
      (member) => `${member.firstName} ${member.lastName}`
    );

    console.log(fullNames);
    return fullNames;
  } catch (error) {
    console.error("Could not fetch members:", error.message);
  }
}

getMemberFullNames();

// TODO: Build an array of all the genres, with no duplicates

async function getUniqueGenres() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();

    const allGenres = data.books.map((book) => book.genre);

    const genres = [...new Set(allGenres)];

    console.log(genres);
    return genres;
  } catch (error) {
    console.error("Could not fetch books:", error.message);
  }
}

getUniqueGenres();

// TODO: Build an array of the books that are out of stock (available is 0)

async function getOutOfStockBooks() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const outOfStock = data.books.filter((book) => book.available === 0);

    console.log(outOfStock);
    return outOfStock;
  } catch (error) {
    console.error("Could not fetch books:", error.message);
  }
}

getOutOfStockBooks();

// TODO: Build an array of overdue loans: not yet returned and due before today

async function getOverdueLoans() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const overdueLoans = data.loans.filter((loan) => {
      const dueDate = new Date(loan.due + "T00:00:00"); 
      return loan.returned === null && dueDate < today;
    });

    console.log(overdueLoans);
    return overdueLoans;
  } catch (error) {
    console.error("Could not fetch loans:", error.message);
  }
}

getOverdueLoans();

// TODO: Combine the members and loans to build an array of { name, totalLoans } objects

async function getMemberLoanTotals() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const { members, loans } = data;

    const memberTotals = members.map((member) => {
    
      const theirLoans = loans.filter((loan) => loan.memberId === member.id);

      return {
        name: `${member.firstName} ${member.lastName}`,
        totalLoans: theirLoans.length,
      };
    });

    console.log(memberTotals);
    return memberTotals;
  } catch (error) {
    console.error("Could not fetch data:", error.message);
  }
}

getMemberLoanTotals();

// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
async function getOverdueLoans() {
  const container = document.getElementById("display");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const { loans, books, members } = await response.json();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const overdueLoans = loans.filter((loan) => {
      const dueDate = new Date(loan.due + "T00:00:00");
      return loan.returned === null && dueDate < today;
    });

    if (overdueLoans.length === 0) {
      container.innerHTML = "<p>No overdue loans.</p>";
      return;
    }

    const listItems = overdueLoans
      .map((loan) => {
        const book = books.find((b) => b.id === loan.bookId);
        const member = members.find((m) => m.id === loan.memberId);

        return `<li>
          <strong>${book.title}</strong> borrowed by
          ${member.firstName} ${member.lastName}, due ${loan.due}
        </li>`;
      })
      .join("");

    container.innerHTML = `<ul>${listItems}</ul>`;
  } catch (error) {
    container.innerHTML = `<p>Could not load loans: ${error.message}</p>`;
  }
}

getOverdueLoans();