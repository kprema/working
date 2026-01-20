import useGetBooks from './getBooks'

const BookList = () =>{
    const {books} = useGetBooks()
    return(
       
    <ul>
        {books && books.map((book)=>{
            return <li>{book.title}</li>
        })}
    </ul>
    )
}

export default BookList

//SRP states ach component should have one clear responsibility or role. 