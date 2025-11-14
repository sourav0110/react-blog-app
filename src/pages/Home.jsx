import React, {use, useEffect, useState} from 'react'
import appWriteService from '../appwrite/config'
import {Container, PostCard} from '../components'
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { set } from 'react-hook-form';
function Home() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const status = useSelector((state) => state.auth.status);

  useEffect(() => {
    appWriteService.getPosts().then((data) => {
      if(data){
        setPosts(data.documents);
      }
    }).catch((error) => {
      console.log(error);
    });
  },[]);

  if(!status){
     return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold hover:text-gray-500">
                                Login to read posts
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
          )
  }else{
    return (<div className='w-full py-8'>
       <Container>
                <div className='flex flex-wrap'>
                     {posts?.map((post) => (
                          <div key={post.$id} className='w-1/4 p-2'>
                              <PostCard post={post} />
                          </div>
                    ))}
                </div>
        </Container>

    </div>)
  }
}

export default Home
