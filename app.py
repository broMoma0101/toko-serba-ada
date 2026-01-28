from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
# Batasi CORS ke origin tertentu untuk keamanan
CORS(app, resources={r"/products": {"origins": "http://127.0.0.1:5500"}})  # Ganti dengan origin frontend Anda

# Data produk sederhana (sebaiknya gunakan database di produksi)
products = [
    {"id": 1, "name": "Dumbbell Set", "price": 500000, "image": "/static/images/dumbell-set.jpg"},  # Gunakan path relatif untuk file lokal
    {"id": 2, "name": "Sepatu Lari", "price": 800000, "image": "foto logo.jpeg"},
    {"id": 3, "name": "Matras Yoga", "price": 300000, "image": "https://m.media-amazon.com/images/I/71kPI8LtYkL.jpg"},
    {"id": 4, "name": "Treadmill Rumah", "price": 5000000, "image": "http://echelonfit.com/cdn/shop/articles/Unlocking_the_Benefits_of_Home_Treadmill_Workouts.png?v=1705507536"}
]

@app.route('/product', methods=['GET'])
def get_products():
    """Mengembalikan daftar produk dalam format JSON."""
    try:
        return jsonify(products), 200
    except Exception as e:
        return jsonify({"error": "Terjadi kesalahan saat mengambil data produk", "message": str(e)}), 500

if __name__ == '__main__':
    # Nonaktifkan debug di produksi
    app.run(host='0.0.0.0', port=5500, debug=True)  # Port dan host eksplisit