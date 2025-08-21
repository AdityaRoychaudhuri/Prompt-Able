import { connection } from "@/utils/database";
import Prompt from "@/models/prompt";

export const GET = async(req) => {
    try {
        await connection();

        const prompts = await Prompt.find({}).populate('creator')

        return new Response(JSON.stringify(prompts), { status : 201 })
    } catch (error) {
        return new Response("Failed to fetch", {status: 500})
    }
} 