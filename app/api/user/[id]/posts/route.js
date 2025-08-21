import { useSession } from "next-auth/react";
import { connection } from "@/utils/database";
import Prompt from "@/models/prompt";


export const GET = async(req, { params }) => {
    try {
        await connection();

        const fetchData = await Prompt.find({
            creator: params.id
        }).populate('creator');
        
        return new Response(JSON.stringify(fetchData), { status: 200 })
    } catch (error) {
        return new Response("Failed to fetch primpts", )
    }
}