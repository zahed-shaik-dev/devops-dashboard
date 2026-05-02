from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.system import get_system_stats

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "OK"}


@app.get("/stats")
def stats():
    return get_system_stats()