import React, {useState, useEffect} from 'react'
import appWriteService from '../appwrite/config'
import {PostCard, Container} from '../components'
function AllPost() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        
        appWriteService.getPosts().then((post) => {
        if(post){
            console.log("useeffect in all post");
            console.log({...post})
            setPosts(post.rows);
        }
    }).catch((error) => console.log(error));

    },[]);

    
  return (
    <div className='w-full py-8'>
        <Container>
            <div className='flex flex-wrap'>
                {posts.map((post) => {
                    console.log(post)
                    return <div key={post.$id} className='w-1/4 p-2'>
                        {console.log("inside map")}
                        {console.log(post.featuredImage)}
                        <PostCard {...post} />
                        </div>
            })}
            </div>
        </Container>
              
    </div>
  )
}

export default AllPost
