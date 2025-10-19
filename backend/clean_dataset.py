import pandas as pd

# Load dataset
df = pd.read_csv("products.csv")

# Drop duplicates and rows without essential info
df.drop_duplicates(inplace=True)
df.dropna(subset=["title", "uniq_id"], inplace=True)

# --- PRICE CLEANING ---
def clean_price(value):
    try:
        if pd.isna(value):
            return None
        value = str(value).replace("$", "").replace("₹", "").replace(",", "").strip()
        value = ''.join(ch for ch in value if ch.isdigit() or ch == '.')
        return float(value) if value else None
    except:
        return None

df["price"] = df["price"].apply(clean_price)

# Fill missing non-numeric values for consistency
df.fillna({
    "brand": "Unknown",
    "color": "Not specified",
    "material": "Not specified",
    "description": "No description available"
}, inplace=True)

# Save cleaned dataset
df.to_csv("products_cleaned.csv", index=False)
print("✅ Dataset cleaned and saved as products_cleaned.csv")
print(df.head())
