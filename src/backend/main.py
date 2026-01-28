"""
CoPlay Backend Server

Handles WebSocket connections between the frontend PWA and Gemini 3 Live API.
"""

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="CoPlay API",
    description="AI Real-time Story Co-creation Backend",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # TODO: restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Health check endpoint."""
    return {"status": "ok", "service": "coplay-backend"}


@app.get("/health")
async def health():
    """Detailed health check."""
    return {
        "status": "healthy",
        "gemini_api": "not_connected",  # TODO: implement actual check
    }


@app.websocket("/ws/session")
async def websocket_session(websocket: WebSocket):
    """
    Main WebSocket endpoint for CoPlay sessions.

    Protocol:
    1. Client connects and sends video/audio streams
    2. Server proxies to Gemini 3 Live API
    3. Server returns audio/text responses to client
    """
    await websocket.accept()

    try:
        while True:
            # Receive data from client
            data = await websocket.receive_bytes()

            # TODO: Process with Gemini 3 Live API
            # For now, just echo back a placeholder
            await websocket.send_json({
                "type": "status",
                "message": "Received data, Gemini integration pending",
            })

    except WebSocketDisconnect:
        print("Client disconnected")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
