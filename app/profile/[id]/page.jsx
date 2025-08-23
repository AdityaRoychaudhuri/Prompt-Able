"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useParams } from "next/navigation"

import Profile from "@/components/Profile"

const userPage = () => {

    const { id } = useParams();
    const searchParams = useSearchParams();
    const name = searchParams.get("name")

    const [userPrompt, setUserPrompt] = useState([])

    useEffect(() => {
        const fetchData = async() => {
            const res = await fetch(`/api/user/${id}/posts`)
            const data = await res.json();

            setUserPrompt(data);
        }

        if(id) fetchData();
    }, [id])

    return (
        <Profile
            name={name}
            data={userPrompt}
            desc={`Welcome to ${name}'s personalized profile page. Explore ${name}'s exceptional prompts and be inspired by the power of their imagination`}
        />
    )
}

export default userPage
