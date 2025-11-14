import React from 'react'
import appwriteservice from '../appwrite/config'
import {Link} from 'react-router'

function PostCard({$id, title, featuredImage}) {
  console.log($id, title, featuredImage)
  return (
    
    <div>
        <Link to={`/post/${$id}`}>
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                <img src='src/assets/placeholder.png' 
                className='rounded-xl'                
                />

            </div>
        </div>
        <h2
        className='text-xl font-bold text-gray-800'
        >{title}</h2>
        </Link>
      
    </div>
  )
}

export default PostCard
