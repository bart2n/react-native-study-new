import {useUser} from '../../hooks/useUser'
import { useRouter } from 'expo-router'
import {useEffect} from 'react'
import {Text,StyleSheet} from 'react-native'
import ThemedView from '../ThemedView'
const UserOnly =({children})=>{
    const { user,authChecked} = useUser()
    const router = useRouter()

    useEffect(()=>{
        if (authChecked&&user==null){
            router.replace('/login')
        }
    },[user,authChecked])

    if(!authChecked||!user){
        return(
        <ThemedView style={styles.container}>
         <Text style={{textAlign:'center',topMargin:'100px'}}>Loading</Text>
         </ThemedView>  
        )
    }
    return children
}
export default UserOnly
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
})