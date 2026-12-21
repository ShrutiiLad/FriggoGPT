import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";

const router = express.Router();

//Get all threads
router.get("/thread", async(req, res) => {
    try {
        const threads = await Thread.find({}).sort({updatedAt: -1});
        //descending order of updatedAt...most recent data on top
        res.json(threads);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }
});

router.get("/thread/:threadId", async(req, res) => {
    const {threadId} = req.params;

    try {
        const thread = await Thread.findOne({threadId});

        if(!thread) {
            return res.status(404).json({error: "Thread not found"});
        }

        return res.json(thread.messages);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch chat"});
    }
});

router.delete("/thread/:threadId", async (req, res) => {
    const {threadId} = req.params;

    try {
        const deletedThread = await Thread.findOneAndDelete({threadId});

        if(!deletedThread) {
            return res.status(404).json({error: "Thread not found"});
        }

        return res.status(200).json({success : "Thread deleted successfully"});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to delete thread"});
    }
});

router.post("/chat", async(req, res) => {
    const {threadId, message} = req.body;

    if(typeof threadId !== "string" || !threadId.trim()) {
        return res.status(400).json({error: "threadId is required"});
    }
    if(typeof message !== "string" || !message.trim()) {
        return res.status(400).json({error: "message is required"});
    }
    if(message.length > 20000) {
        return res.status(400).json({error: "message is too long"});
    }

    const normalizedThreadId = threadId.trim();
    const normalizedMessage = message.trim();

    try {
        let thread = await Thread.findOne({threadId: normalizedThreadId});

        if(!thread) {
            //create a new thread in Db
            thread = new Thread({
                threadId: normalizedThreadId,
                title: normalizedMessage.slice(0, 80),
                messages: [{role: "user", content: normalizedMessage}]
            });
        } else {
            thread.messages.push({role: "user", content: normalizedMessage});
        }

        const conversation = thread.messages.map(({role, content}) => ({role, content}));
        const assistantReply = await getOpenAIAPIResponse(conversation);

        thread.messages.push({role: "assistant", content: assistantReply});
        thread.updatedAt = new Date();

        await thread.save();
        return res.json({reply: assistantReply});
    } catch(err) {
        console.error("Chat request failed:", err.message);
        return res.status(502).json({error: "The assistant is currently unavailable"});
    }
});




export default router;