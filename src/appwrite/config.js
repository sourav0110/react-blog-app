import conf from "../conf/conf.js";
import {Client, ID, TablesDB, Storage, Query} from "appwrite";

export class Service{
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl) // Your Appwrite Endpoint
            .setProject(conf.appwriteProjectId); // Your project ID
        this.tablesDB = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }
    
    async createPost({title, slug, content, featuredImage, status, userid}){
        try{
            return await this.tablesDB.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableName,
                rowId: slug,
                data: { title, content, featuredImage, status, userid }
            });
        }catch(err){
            console.log("Appwrite service :: createPost :: ", err);
        }
    }

    async updatePost(slug, {title, content, featuredImage, status}){
        try{
            return await this.tablesDB.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableName,
                rowId: slug,
                data: { title, content, featuredImage, status }
        });
        }catch(err){
            console.log("Appwrite service :: updatePost :: ", err);
        }
    }

    async  deletePost(slug){
        try{
            await this.tablesDB.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableName,
                rowId: slug,
            });
            return true;
        }catch(err){
            console.log("Appwrite service :: deletePost :: ", err);
            return false;
        }
    }

    async getPost(slug){
        try{
            return await this.tablesDB.getRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableName,
                rowId: slug,

            });
        }catch(err){
            console.log("Appwrite service :: getPost :: ", err);
        }
    }

    async getPosts(){
        try{
            const queries = [Query.equal("status","active")]
            console.log("inside get posts")
            const post =  await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableName,
                queries: queries,
            });



            return post
        }catch(err){
            console.log("Appwrite service :: getPosts :: ", err);
        }
    }

    async uploadFile(file){
        try{
            return await this.bucket.createFile({
                    bucketId: conf.appwriteBucketId,
                    fileId: ID.unique(),
                    file: file
                })

        }catch(err){
            console.log("Appwrite service :: uploadFile :: ", err);
            return false;
        }
    }

    async deleteFile(fileId){
        try{
            await this.bucket.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId: fileId
            });
            return true;
        }catch(err){
            console.log("Appwrite service :: deleteFile :: ", err);
            return false;
        }
    }
    getFilePreview(featuredImage){
        console.log(`inside getFilePreview ${featuredImage}`)
        try{
            const url =  this.bucket.getFilePreview({
            bucketId: conf.appwriteBucketId,
            fileId: featuredImage
            });
            console.log(url);
            return url;
        }catch(err){
            console.log("Appwrite service :: getFilePreview :: ", err);
        }        
    }
    
};






const service = new Service();

export default service;