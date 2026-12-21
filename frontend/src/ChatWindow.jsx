import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContent.jsx";
import { useCallback, useContext, useRef, useState } from "react";
import {ScaleLoader} from "react-spinners";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function ChatWindow() {
    const {prompt, setPrompt, setReply, currThreadId, setPrevChats, setNewChat} = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [error, setError] = useState("");
    const [stopGeneration, setStopGeneration] = useState(0);
    const abortControllerRef = useRef(null);

    const handleTypingComplete = useCallback(() => {
        setLoading(false);
    }, []);

    const getReply = async () => {
        const message = prompt.trim();
        if (!message || loading) return;

        setLoading(true);
        setError("");
        setStopGeneration(0);
        abortControllerRef.current = new AbortController();
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message,
                threadId: currThreadId
            }),
            signal: abortControllerRef.current.signal
        };

        try {
            const response = await fetch(`${API_URL}/api/chat`, options);
            const res = await response.json();
            if (!response.ok) {
                throw new Error(res.error || "Failed to get a reply");
            }
            setReply(res.reply);
            setPrevChats(prevChats => [
                ...prevChats,
                {role: "user", content: message},
                {role: "assistant", content: res.reply}
            ]);
            setNewChat(false);
            setPrompt("");
        } catch(err) {
            if (err.name === "AbortError") return;
            setError(err.message || "Failed to get a reply");
            setLoading(false);
        } finally {
            abortControllerRef.current = null;
        }
    }

    const stopReply = () => {
        abortControllerRef.current?.abort();
        setStopGeneration(value => value + 1);
        setReply(null);
        setLoading(false);
        setError("");
    }

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }

    return (
        <div className="chatWindow">
            <div className="navbar">
                <span>FriggoGPT <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv" onClick={handleProfileClick}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            {
                isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem"><i className="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropDownItem"><i className="fa-solid fa-cloud-arrow-up"></i> Upgrade plan</div>
                </div>
            }
            <Chat
                stopGeneration={stopGeneration}
                onTypingComplete={handleTypingComplete}
            />

            <ScaleLoader color="#fff" loading={loading}>
            </ScaleLoader>
            {error && <p className="errorMessage" role="alert">{error}</p>}
            
            <div className="chatInput">
                <div className="inputBox">
                    <input placeholder="Ask anything"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && getReply()}
                        disabled={loading}
                    >
                           
                    </input>
                    {loading ? (
                        <button id="submit" className="stopButton" type="button" onClick={stopReply} aria-label="Stop response">
                            <i className="fa-solid fa-stop"></i>
                        </button>
                    ) : (
                        <button id="submit" type="button" onClick={getReply} aria-label="Send message">
                            <i className="fa-solid fa-paper-plane"></i>
                        </button>
                    )}
                </div>
                <p className="info">
                    FriggoGPT can make mistakes. Check important info. See Cookie Preferences.
                </p>
            </div>
        </div>
    )
}

export default ChatWindow;