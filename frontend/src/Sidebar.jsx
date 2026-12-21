import "./Sidebar.css";
import { useCallback, useContext, useEffect } from "react";
import { MyContext } from "./MyContent.jsx";
import {v1 as uuidv1} from "uuid";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function Sidebar() {
    const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats} = useContext(MyContext);

    const getAllThreads = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/api/thread`);
            const res = await response.json();
            if (!response.ok) throw new Error(res.error || "Failed to fetch threads");
            setAllThreads(res.map(thread => ({threadId: thread.threadId, title: thread.title})));
        } catch {
            setAllThreads([]);
        }
    }, [setAllThreads]);

    useEffect(() => {
        getAllThreads();
    }, [currThreadId, getAllThreads]);


    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
    }

    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try {
            const response = await fetch(`${API_URL}/api/thread/${encodeURIComponent(newThreadId)}`);
            const res = await response.json();
            if (!response.ok) throw new Error(res.error || "Failed to fetch chat");
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        } catch {
            setPrevChats([]);
            setReply(null);
        }
    }   

    const deleteThread = async (threadId) => {
        try {
            const response = await fetch(`${API_URL}/api/thread/${encodeURIComponent(threadId)}`, {
                method: "DELETE"
            });
            const res = await response.json();
            if (!response.ok) throw new Error(res.error || "Failed to delete thread");

            //updated threads re-render
            setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));

            if(threadId === currThreadId) {
                createNewChat();
            }

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <section className="sidebar">
            <button onClick={createNewChat}>
                <img src="src/assets/blacklogo.png" alt="gpt logo" className="logo"></img>
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>


            <ul className="history">
                {
                    allThreads?.map((thread) => (
                        <li key={thread.threadId}
                            onClick={() => changeThread(thread.threadId)}
                            className={thread.threadId === currThreadId ? "highlighted": " "}
                        >
                            {thread.title}
                            <button
                                className="trashButton"
                                type="button"
                                aria-label={`Delete ${thread.title}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteThread(thread.threadId);
                                }}
                            >
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </li>
                    ))
                }
            </ul>
 
            <div className="sign">
                <p>By Shruti &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;