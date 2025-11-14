import React, {useEffect, useState} from 'react'
import { Container, PostForm } from '../components'
import appWriteService from '../appwrite/config'
import { useParams, useNavigate } from 'react-router';
import { set } from 'react-hook-form';

function EditPost() {
    const [post, setPost] = useState([]);
    const {slug} = useParams();
    const navigate = useNavigate();
    useEffect(() => {
        if(slug){
            appWriteService.getPost(slug).then((data) => {
                if(data){
                    setPost(data);
                }
            }).catch((error) => console.log(error));
        }
        else{
            navigate('/');
        }

    },[slug, navigate]);

  return post ? (
    <Container>
        <PostForm post={post} />
    </Container>
  ): null;
}

export default EditPost
