import { StyleSheet, Text, Keyboard, TouchableWithoutFeedback} from 'react-native'
import { Link } from 'expo-router'
import {Colors} from  '../../constants/Colors'
import ThemedView from '../../components/ThemedView'
import ThemedButton from '../../components/ThemedButton'
import ThemedText from '../../components/ThemedText'
import ThemedTextInput from '../../components/ThemedTextInput'
import Spacer from '../../components/Spacer'
import {useState} from 'react'
import {useUser} from '../../hooks/useUser'

const Register = () => {
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')

    const{ register} = useUser()
    const handleSubmit = async () =>{
        try{
          await register(email,password)
          console.log('current user is:',user)
        }catch(error){
        }
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemedView style={styles.container}>
        <Spacer/>
        <ThemedText title={true} style={styles.title}>
            Register for an Account.
        </ThemedText>
        <ThemedTextInput 
                style={{width:'80%',marginBottom:20}}
                placeholder='Email'
                keyboardType='email-address'
                onChangeText={setEmail}
                value={email}
                />
                <ThemedTextInput 
                style={{width:'80%',marginBottom:20}}
                placeholder='Password'
                keyboardType='email-address'
                onChangeText={setPassword}
                value={password}
                secureTextEntry
                />
        <ThemedButton onPress={handleSubmit}>
            <Text style={{ color: '#f2f2f2' }}>Register</Text>
        </ThemedButton>
        <Spacer height={100}/>
        <Link href='/login'>
          <ThemedText style={{ textAlign: 'center' }}>
            Login instead
          </ThemedText>
        </Link>

    </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default Register

const styles = StyleSheet.create({
    
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 30
  
  },
   btn: {
      backgroundColor: Colors.primary,
      padding: 15,
      borderRadius: 5,
    },
    pressed: {
      opacity: 0.8
    }
})