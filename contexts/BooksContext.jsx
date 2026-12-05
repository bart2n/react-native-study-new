import { createContext, useState} from 'react'
import { databases } from '../lib/appwrite'

const DATABASE_ID = "6b13f19e001c357bb7ff"
const COLLECTION_ID = "6b13f1c20004d6604152"

export const BooksContext = createContext()


export function BooksProvider({ children}){
    const [books, setBooks] = useState([])

    async function fetchBooks(){
        try{

        }catch(error){
            console.error(error.message)
        }
    }
    async function fetchBookById(id){
        try{

        }catch(error){
            console.error(error.message)
        }
    }
    async function createBook(data){
        try{

        }catch(error){
            console.error(error.message)
        }
    }
    async function deleteBook(id){
        try{

        }catch(error){
            console.error(error.message)
        }
    }
    return(
        <BookContext.Provider 
        value={{ books, fetchBooks, fetchBookById, createBook, deleteBook}}>
            {children}
        </BookContext.Provider>
    )
}