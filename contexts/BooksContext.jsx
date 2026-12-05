import { createContext, useState, useEffect} from 'react'
import { databases, client} from '../lib/appwrite'
import { useUser } from "../hooks/useUser"
import { ID, Permission, Role, Query } from "react-native-appwrite"

const DATABASE_ID = "6b13f19e001c357bb7ff"
const COLLECTION_ID = "6b13f1c20004d6604152"

export const BooksContext = createContext()


export function BooksProvider({ children}){
    const [books, setBooks] = useState([])
    const { user } = useUser()

    async function fetchBooks(){
        try{
            const response  = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('userId', user.$id)
                ]
            )
            setBooks(response.documents)
            console.log(response.documents)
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
            await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                {...data, userId: user.$id},
                [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id)),
                ]
            )
            await fetchBooks()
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
    useEffect(()=>{
        let unsubscribe
        const channel= `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`
        if (user){
            fetchBooks()
            unsubscribe = client.subscribe(channel, (response)=>{
                const { events} = response

                if(events.some((event) => event.includes('create'))){
                    fetchBooks()
                }
            })
        }else{
            setBooks([])
        }
        return () => {
            if(unsubscribe) unsubscribe()
        }
    },[user])
    return(
        <BooksContext.Provider 
        value={{ books, fetchBooks, fetchBookById, createBook, deleteBook}}>
            {children}
        </BooksContext.Provider>
    )
}