import { useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    // Simulate fetching books from an API
    const mockBooks = [
      { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
      { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
      { id: 3, title: '1984', author: 'George Orwell' },
    ];
    const filteredBooks = mockBooks.filter((book) =>
      book.title.toLowerCase().includes(query.toLowerCase())
    );
    setBooks(filteredBooks);
  };

  return (
    <div className="App">
      <h1>Book Finder</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <div className="book-results">
        {books.length > 0 ? (
          <ul>
            {books.map((book) => (
              <li key={book.id}>
                <strong>{book.title}</strong> by {book.author}
              </li>
            ))}
          </ul>
        ) : (
          <p>No books found. Try searching for something else.</p>
        )}
      </div>
    </div>
  );
}

export default App;
