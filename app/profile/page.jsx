"use client"

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

import Profile from '@/components/Profile'

const MyProfile = () => {
    
    const router = useRouter();
    const { data: session } = useSession();
    const [myPost, setMyPost] = useState([])

    useEffect(() => {
        const fetchData = async() => {
            const res = await fetch(`/api/user/${session?.user.id}/posts`)
            const data = await res.json();

            setMyPost(data)
        }

        if(session?.user.id) fetchData();
    }, [])
    
    const handleEdit = (post) => {
        router.push(`/update-prompt?id=${post._id}`)
    }

    const handleDelete = async(post) => {
        const checkDelete = confirm("Are you sure you want to delete the data?")

        if(checkDelete){
            try {
                await fetch(`/api/prompt/${post._id.toString()}`, {
                    method: 'DELETE'
                });

                const filtered = myPost.filter((p) => (
                    p._id !== post._id
                ))

                setMyPost(filtered)
            } catch (error) {
                
            }
        }
    }

    return (
    <Profile
        name="My"
        desc="Welcome to your personalized profile"
        data={myPost}
        handleEdit = {handleEdit}
        handleDelete= {handleDelete}
    />
  )
}

export default MyProfile