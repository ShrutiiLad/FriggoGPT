# FriggoGPT
<<<<<<< HEAD

FriggoGPT is a simple ChatGPT-style web app. It uses Node.js to run the Express API and Vite tooling, React for the frontend, MongoDB for conversation history, and OpenAI for replies.

## Features

- Start conversations and switch between saved chats
- Continue a conversation with its earlier messages as context
- Delete saved chats
- Render assistant replies as Markdown, including highlighted code

## Requirements

- Node.js 20.19+ (or 22.12+)
- MongoDB, running locally or available through a MongoDB connection URI
- An OpenAI API key with access to `gpt-4o-mini`

## Setup

The frontend and backend are separate Node.js projects, so install their dependencies separately.

If these environment files do not already exist, copy the examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` and set `OPENAI_API_KEY` to your key. Set `MONGODB_URI` to your MongoDB connection string if you are not using the local default:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/friggo
OPENAI_API_KEY=your-openai-api-key
PORT=8080
```

The frontend uses `http://localhost:8080` by default. To use a different backend URL, set `VITE_API_URL` in `frontend/.env` and restart the frontend.

Do not overwrite an existing `.env` file if it already contains your credentials. Never commit or share your OpenAI API key.

## Run locally

Start MongoDB first. Then run the backend and frontend in separate terminals:

**Terminal 1 — backend**

```bash
cd backend
npm install
npm run dev
```

The backend listens on `http://localhost:8080`. Its health endpoint is `http://localhost:8080/`.

**Terminal 2 — frontend**

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints, usually [http://localhost:5173](http://localhost:5173).

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Backend health check |
| `GET` | `/api/thread` | List saved conversations, newest first |
| `GET` | `/api/thread/:threadId` | Get messages for a conversation |
| `POST` | `/api/chat` | Send a message and get an assistant reply |
| `DELETE` | `/api/thread/:threadId` | Delete a conversation |

`POST /api/chat` expects JSON:

```json
{
  "threadId": "a-unique-thread-id",
  "message": "Help me write a function"
}
```

It returns:

```json
{
  "reply": "The assistant's response"
}
```

## Development checks

Run these from the `frontend` directory:

```bash
npm run build
npm run lint
```

## Troubleshooting

- **“Failed to fetch”** — Make sure the backend is running on port `8080`, then reload the frontend. If you changed the backend port, update `VITE_API_URL`.
- **“The assistant is currently unavailable”** — Check that MongoDB is reachable and `OPENAI_API_KEY` is valid. The backend terminal may contain more detail.
- **Port already in use** — Stop the existing server in its terminal with Ctrl+C before starting another copy.
- **No chat history** — Conversations are saved in MongoDB; make sure the app is using the expected database in `MONGODB_URI`.

## Security note

This project currently has no login or per-user access control. The chat API is unauthenticated and the backend uses permissive CORS for local development. Do not expose it publicly or store sensitive conversations without adding authentication and restricting access first.
=======
FrigoGPT – An AI-powered conversational chatbot that delivers intelligent, context-aware responses through a clean and interactive user interface.
>>>>>>> 673b19dbf0766e6e4abeadb41b5116e2f5786724
