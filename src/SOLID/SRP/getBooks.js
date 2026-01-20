import { useState, useEffect } from "react";

const useGetBooks = () => {
    const [books, setBooks] = useState()
  
    const fetchBooks = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await response.json()
        setBooks(data);
        
      } catch (err) {
        console.log(err.message);
      }
    };
  
    useEffect(() => {
      fetchBooks();
    }, []);
    return { books }
  }
  export default useGetBooks;