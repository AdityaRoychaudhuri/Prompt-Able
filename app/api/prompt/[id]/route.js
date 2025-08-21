import { connection } from "@/utils/database";
import Prompt from "@/models/prompt";

// GET 
export const GET = async(req, { params }) => {
    try {
        await connection();

        const prompt = await Prompt.findById(params.id).populate('creator');
        if(!prompt) return new Response("No prompts found!", { status: 404 });

        const data = JSON.stringify(prompt);

        return new Response(data, {
            status: 200,
            headers: { "Content-Type": "application/json"} 
        })
    } catch (error) {
        return new Response("Failed to fetch data!", { status: 501 })
    }
}

// PATCH

export const PATCH = async(req, { params }) => {
    const { prompt, tag } = await req.json();

    try {
        await connection();

        const currPrompt = await Prompt.findById(params.id);
        if(!currPrompt) return new Response("Prompt not found!", { status: 404 });

        currPrompt.prompt = prompt;
        currPrompt.tag = tag;

        await currPrompt.save()

        return new Response(JSON.stringify(currPrompt), {
            status: 200,
            headers: { "Content-Type" : "application/json" }
        });

    } catch (error) {
        return new Response("Failed to update prompt!", { status: 500 })
    }
}

// DELETE
export const DELETE = async(req, { params }) => {
    try {
        await connection();

        await Prompt.findByIdAndDelete(params.id);

        return new Response("Deleted successfully", { status: 300 })
    } catch (error) {
        return new Response("Delete unsuccessful", { status: 500 });
    }
}