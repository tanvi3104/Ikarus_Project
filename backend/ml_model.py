# ml_model.py
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# Load cleaned dataset
df = pd.read_csv("products_cleaned.csv")

# Fill missing values with empty strings
df['description'] = df['description'].fillna('')
df['title'] = df['title'].fillna('')

# Combine title + description as a single text for similarity
df['combined_text'] = df['title'] + ' ' + df['description']

# Create TF-IDF matrix
vectorizer = TfidfVectorizer(stop_words='english')
tfidf_matrix = vectorizer.fit_transform(df['combined_text'])

# Function to get recommendations
def get_recommendations(product_name, top_n=5):
    # Find the product index closest to the name
    # Lowercase for matching
    product_name = product_name.lower()
    matches = df['title'].str.lower().str.contains(product_name)
    
    if not matches.any():
        return []  # No matching product found
    
    idx = np.where(matches)[0][0]
    
    # Compute cosine similarity with all products
    cosine_sim = cosine_similarity(tfidf_matrix[idx], tfidf_matrix).flatten()
    
    # Get top N similar products (excluding itself)
    similar_indices = cosine_sim.argsort()[::-1][1:top_n+1]
    
    recommendations = []
    for i in similar_indices:
        product = df.iloc[i]
        recommendations.append({
            "title": product['title'],
            "price": product['price'] if pd.notna(product['price']) else "Price not available",
            "description": product['description'] if product['description'] else "No description available",
            "brand": product['brand'] if pd.notna(product['brand']) else "Unknown",
            "material": product['material'] if pd.notna(product['material']) else "Unknown",
            "color": product['color'] if pd.notna(product['color']) else "Unknown",
            "image": eval(product['images'])[0] if pd.notna(product['images']) and len(eval(product['images']))>0 else ""
        })
    return recommendations
