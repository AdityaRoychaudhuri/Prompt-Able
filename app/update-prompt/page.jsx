"use client"

import React, { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

import Form from '@/components/Form'

const UpdatePost = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [post, setPost] = useState({
        prompt: '',
        tag: ''
    })
    const [submit, setSubmit] = useState(false)
    const promptId = searchParams.get('id');


    useEffect(() => {
        const promptDetails = async() => {
            const res = await fetch(`/api/prompt/${promptId}`)
            const data = await res.json();

            setPost({
                prompt: data.prompt,
                tag: data.tag,
            })
        }

        if(promptId) promptDetails();
    }, [promptId]);


    const updatePrompt = async(e) => {
        e.preventDefault();
        setSubmit(true)

        if(!promptId) return alert("Prompt ID not found!");

        try {
            const res = await fetch(`/api/prompt/${promptId}`, {
                method: 'PATCH',
                body: JSON.stringify({
                    prompt: post.prompt,
                    tag: post.tag,
                })
            })

            if(res.ok){
                router.push('/')
            }
        } catch (error) {
            console.log(error)
        }finally{
            setSubmit(false);
        }
    }

    return (
        <Form
            type="Update"
            post={post}
            submit={submit}
            handleSubmit={updatePrompt}
            setPost={setPost}
        />
    )
}

export default UpdatePost