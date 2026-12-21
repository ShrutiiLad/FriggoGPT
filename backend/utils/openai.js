import "dotenv/config";

const getOpenAIAPIResponse = async(messages) => {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not configured");
    }

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages
        })
    };

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", options);
        const data = await response.json();

        if (!response.ok) {
            const apiMessage = data?.error?.message || "OpenAI request failed";
            throw new Error(apiMessage);
        }

        const content = data?.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error("OpenAI returned an empty response");
        }

        return content;
    } catch(err) {
        throw new Error(`OpenAI request failed: ${err.message}`);
    }
}

export default getOpenAIAPIResponse;