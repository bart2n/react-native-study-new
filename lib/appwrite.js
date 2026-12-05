import { Client, Account, Avatars, Databases } from "react-native-appwrite"

export const client = new Client()

client
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6b0847eb002bb318fb96')
  .setPlatform('dev.netninja.sheflie')

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)