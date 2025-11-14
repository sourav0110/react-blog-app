import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl) // Your Appwrite Endpoint
            .setProject(conf.appwriteProjectId); // Your project ID
        this.account = new Account(this.client);
    }
    async createAccount({email, password, name}) {
        try{
            const userAccount = await this.account.create(
                {
                    userId: ID.unique(), 
                    email: email,
                    password: password, 
                    name: name
            });
            if (userAccount){
                //call another method for login
                return this.login({email, password});
            }else{
                return userAccount;
            }

        }catch(err){
            throw err;
        }

    }
    async login({email, password}) {
        try{
            return await this.account.createEmailPasswordSession({
                email: email,
                password: password
            });
        }catch(err){
            throw err;
        }
    }
    async getCurrentUser() {
        try{
            return await this.account.get();
        }catch(err){
            console.log("Appwrite service :: getCurrentUser :: ", err);
        }
        return null;
    }
    async logout() {
        try{
            return await this.account.deleteSessions();
        }catch(err){
            throw err;
        }
    }
}

const authService = new AuthService();

export default authService;