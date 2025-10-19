# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ml_model import get_recommendations

app = FastAPI()

# Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can specify your frontend URL instead of "*"
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to the Product Recommendation API"}

@app.get("/recommend")
async def recommend(product: str):
    """
    API endpoint to get product recommendations
    Example: /recommend?product=chair
    """
    recs = get_recommendations(product)
    if not recs:
        return {"product": product, "recommendations": [], "message": "No recommendations found"}
    return {"product": product, "recommendations": recs}
