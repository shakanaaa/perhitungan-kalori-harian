const foodNutritionDatabase = {
    "apple": { name: "Apel", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, category: "buah" },
    "banana": { name: "Pisang", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, category: "buah" },
    "orange": { name: "Jeruk", calories: 47, protein: 0.9, carbs: 12, fat: 0.1, category: "buah" },
    "strawberry": { name: "Stroberi", calories: 32, protein: 0.7, carbs: 8, fat: 0.3, category: "buah" },
    "grape": { name: "Anggur", calories: 69, protein: 0.7, carbs: 18, fat: 0.2, category: "buah" },
    "watermelon": { name: "Semangka", calories: 30, protein: 0.6, carbs: 8, fat: 0.2, category: "buah" },
    "pineapple": { name: "Nanas", calories: 50, protein: 0.5, carbs: 13, fat: 0.1, category: "buah" },
    "mango": { name: "Mangga", calories: 60, protein: 0.8, carbs: 15, fat: 0.4, category: "buah" },
    "avocado": { name: "Alpukat", calories: 160, protein: 2, carbs: 9, fat: 15, category: "buah" },
    "kiwi": { name: "Kiwi", calories: 61, protein: 1.1, carbs: 15, fat: 0.5, category: "buah" },
    "pear": { name: "Pir", calories: 57, protein: 0.4, carbs: 15, fat: 0.1, category: "buah" }, 
    "peach": { name: "Persik", calories: 39, protein: 0.9, carbs: 10, fat: 0.3, category: "buah" },
    "cherry": { name: "Ceri", calories: 50, protein: 1, carbs: 12, fat: 0.3, category: "buah" },
    "blueberry": { name: "Blueberry", calories: 57, protein: 0.7, carbs: 14, fat: 0.3, category: "buah" },
    "raspberry": { name: "Raspberry", calories: 52, protein: 1.2, carbs: 12, fat: 0.7, category: "buah" },
    "lemon": { name: "Lemon", calories: 29, protein: 1.1, carbs: 9, fat: 0.3, category: "buah" },
    "lime": { name: "Jeruk Nipis", calories: 30, protein: 0.7, carbs: 11, fat: 0.2, category: "buah" },
    "pomegranate": { name: "Delima", calories: 83, protein: 1.7, carbs: 19, fat: 1.2, category: "buah" },
    "coconut": { name: "Kelapa", calories: 354, protein: 3.3, carbs: 15, fat: 33, category: "buah" },
    "papaya": { name: "Pepaya", calories: 43, protein: 0.5, carbs: 11, fat: 0.3, category: "buah" },
    "fig": { name: "Ara", calories: 74, protein: 0.8, carbs: 19, fat: 0.3, category: "buah" },
    "plum": { name: "Plum", calories: 46, protein: 0.7, carbs: 11, fat: 0.3, category: "buah" },
    "apricot": { name: "Aprikot", calories: 48, protein: 1.4, carbs: 11, fat: 0.4, category: "buah" },
    "date": { name: "Kurma", calories: 282, protein: 2.5, carbs: 75, fat: 0.4, category: "buah" },
    "persimmon": { name: "Kesemek", calories: 127, protein: 0.8, carbs: 34, fat: 0.4, category: "buah" },
    "guava": { name: "Jambu Biji", calories: 68, protein: 2.6, carbs: 14, fat: 1, category: "buah" },
    "lychee": { name: "Leci", calories: 66, protein: 0.8, carbs: 17, fat: 0.4, category: "buah" },
    "passion fruit": { name: "Markisa", calories: 97, protein: 2.2, carbs: 23, fat: 0.7, category: "buah" },
    "dragon fruit": { name: "Buah Naga", calories: 60, protein: 1.2, carbs: 13, fat: 0.4, category: "buah" },
    "starfruit": { name: "Belimbing", calories: 31, protein: 1, carbs: 7, fat: 0.3, category: "buah" },
    "jackfruit": { name: "Nangka", calories: 95, protein: 1.7, carbs: 23, fat: 0.6, category: "buah" },
    "breadfruit": { name: "Sukun", calories: 103, protein: 1.1, carbs: 27, fat: 0.2, category: "buah" },
    "soursop": { name: "Sirsak", calories: 66, protein: 1, carbs: 17, fat: 0.3, category: "buah" },
    "custard apple": { name: "Srikaya", calories: 94, protein: 1.7, carbs: 24, fat: 0.3, category: "buah" },
    "rambutan": { name: "Rambutan", calories: 84, protein: 0.9, carbs: 21, fat: 0.2, category: "buah" },
    "mangosteen": { name: "Manggis", calories: 73, protein: 0.6, carbs: 18, fat: 0.6, category: "buah" },
    "durian": { name: "Durian", calories: 147, protein: 1.5, carbs: 27, fat: 5, category: "buah" },
    "longan": { name: "Lengkeng", calories: 60, protein: 1.3, carbs: 15, fat: 0.1, category: "buah" },
    "salak": { name: "Salak", calories: 82, protein: 0.4, carbs: 21, fat: 0.4, category: "buah" },
    "sapodilla": { name: "Sawo", calories: 83, protein: 0.4, carbs: 20, fat: 1.1, category: "buah" },
    "duku": { name: "Duku", calories: 70, protein: 1, carbs: 18, fat: 0.2, category: "buah" },
    "langsat": { name: "Langsat", calories: 57, protein: 0.8, carbs: 14, fat: 0.2, category: "buah" },
    "cempedak": { name: "Cempedak", calories: 117, protein: 2.5, carbs: 28, fat: 0.4, category: "buah" },
    "bacang": { name: "Bacang", calories: 65, protein: 0.5, carbs: 17, fat: 0.2, category: "buah" },
    "gandaria": { name: "Gandaria", calories: 43, protein: 0.6, carbs: 11, fat: 0.2, category: "buah" },
    "kedondong": { name: "Kedondong", calories: 41, protein: 0.5, carbs: 10, fat: 0.1, category: "buah" },
    "jambu air": { name: "Jambu Air", calories: 25, protein: 0.6, carbs: 6, fat: 0.2, category: "buah" },
    "jambu bol": { name: "Jambu Bol", calories: 56, protein: 0.8, carbs: 14, fat: 0.1, category: "buah" },
    "buah merah": { name: "Buah Merah", calories: 400, protein: 3, carbs: 55, fat: 20, category: "buah" },
    "matoa": { name: "Matoa", calories: 65, protein: 0.7, carbs: 16, fat: 0.2, category: "buah" },
    "broccoli": { name: "Brokoli", calories: 34, protein: 2.8, carbs: 7, fat: 0.4, category: "sayuran" },
    "carrot": { name: "Wortel", calories: 41, protein: 0.9, carbs: 10, fat: 0.2, category: "sayuran" },
    "tomato": { name: "Tomat", calories: 18, protein: 0.9, carbs: 4, fat: 0.2, category: "sayuran" },
    "potato": { name: "Kentang", calories: 77, protein: 2, carbs: 17, fat: 0.1, category: "sayuran" },
    "spinach": { name: "Bayam", calories: 23, protein: 2.9, carbs: 4, fat: 0.4, category: "sayuran" },
    "cabbage": { name: "Kubis", calories: 25, protein: 1.3, carbs: 6, fat: 0.1, category: "sayuran" },
    "cauliflower": { name: "Kembang Kol", calories: 25, protein: 2, carbs: 5, fat: 0.3, category: "sayuran" },
    "onion": { name: "Bawang Bombay", calories: 40, protein: 1.1, carbs: 9, fat: 0.1, category: "sayuran" },
    "garlic": { name: "Bawang Putih", calories: 149, protein: 6.4, carbs: 33, fat: 0.5, category: "sayuran" },
    "cucumber": { name: "Mentimun", calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, category: "sayuran" },
    "bell pepper": { name: "Paprika", calories: 31, protein: 1, carbs: 6, fat: 0.3, category: "sayuran" },
    "mushroom": { name: "Jamur", calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3, category: "sayuran" },
    "corn": { name: "Jagung", calories: 86, protein: 3.3, carbs: 19, fat: 1.4, category: "sayuran" },
    "pea": { name: "Kacang Polong", calories: 81, protein: 5.4, carbs: 14, fat: 0.4, category: "sayuran" },
    "asparagus": { name: "Asparagus", calories: 20, protein: 2.2, carbs: 4, fat: 0.1, category: "sayuran" },
    "celery": { name: "Seledri", calories: 14, protein: 0.7, carbs: 3, fat: 0.2, category: "sayuran" },
    "lettuce": { name: "Selada", calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, category: "sayuran" },
    "eggplant": { name: "Terong", calories: 25, protein: 1, carbs: 6, fat: 0.2, category: "sayuran" },
    "zucchini": { name: "Zukini", calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3, category: "sayuran" },
    "pumpkin": { name: "Labu", calories: 26, protein: 1, carbs: 7, fat: 0.1, category: "sayuran" },
    "sweet potato": { name: "Ubi Jalar", calories: 86, protein: 1.6, carbs: 20, fat: 0.1, category: "sayuran" },
    "beetroot": { name: "Bit", calories: 43, protein: 1.6, carbs: 10, fat: 0.2, category: "sayuran" },
    "radish": { name: "Lobak", calories: 16, protein: 0.7, carbs: 3.4, fat: 0.1, category: "sayuran" },
    "artichoke": { name: "Artichoke", calories: 47, protein: 3.3, carbs: 11, fat: 0.2, category: "sayuran" },
    "brussels sprout": { name: "Brussels Sprout", calories: 43, protein: 3.4, carbs: 9, fat: 0.3, category: "sayuran" },
    "kale": { name: "Kale", calories: 49, protein: 4.3, carbs: 9, fat: 0.9, category: "sayuran" },
    "collard greens": { name: "Collard Greens", calories: 32, protein: 3, carbs: 6, fat: 0.6, category: "sayuran" },
    "okra": { name: "Okra", calories: 33, protein: 2, carbs: 7, fat: 0.2, category: "sayuran" },
    "rhubarb": { name: "Rhubarb", calories: 21, protein: 0.9, carbs: 4.5, fat: 0.2, category: "sayuran" },
    "turnip": { name: "Turnip", calories: 28, protein: 0.9, carbs: 6, fat: 0.1, category: "sayuran" },
    "water spinach": { name: "Kangkung", calories: 19, protein: 2.6, carbs: 3, fat: 0.2, category: "sayuran" },
    "cassava leaf": { name: "Daun Singkong", calories: 37, protein: 3.7, carbs: 7, fat: 1, category: "sayuran" },
    "papaya leaf": { name: "Daun Pepaya", calories: 39, protein: 2.6, carbs: 8, fat: 0.3, category: "sayuran" },
    "long bean": { name: "Kacang Panjang", calories: 47, protein: 2.8, carbs: 8, fat: 0.4, category: "sayuran" },
    "winged bean": { name: "Kecipir", calories: 49, protein: 6.9, carbs: 8, fat: 0.9, category: "sayuran" },
    "chayote": { name: "Labu Siam", calories: 19, protein: 0.8, carbs: 4.5, fat: 0.1, category: "sayuran" },
    "bitter melon": { name: "Pare", calories: 17, protein: 1, carbs: 3.7, fat: 0.2, category: "sayuran" },
    "taro": { name: "Talas", calories: 112, protein: 1.5, carbs: 26, fat: 0.2, category: "sayuran" },
    "cassava": { name: "Singkong", calories: 160, protein: 1.4, carbs: 38, fat: 0.3, category: "sayuran" },
    "yam bean": { name: "Bengkuang", calories: 38, protein: 0.7, carbs: 9, fat: 0.1, category: "sayuran" },
    "morinda": { name: "Mengkudu", calories: 44, protein: 0.5, carbs: 10, fat: 0.3, category: "sayuran" },
    "katuk": { name: "Daun Katuk", calories: 59, protein: 6.4, carbs: 7, fat: 1, category: "sayuran" },
    "melinjo": { name: "Melinjo", calories: 142, protein: 11, carbs: 25, fat: 1.5, category: "sayuran" },
    "jicama": { name: "Bengkuang", calories: 38, protein: 0.7, carbs: 9, fat: 0.1, category: "sayuran" },
    "chicken": { name: "Ayam", calories: 165, protein: 31, carbs: 0, fat: 3.6, category: "protein" },
    "beef": { name: "Daging Sapi", calories: 250, protein: 26, carbs: 0, fat: 15, category: "protein" },
    "pork": { name: "Babi", calories: 242, protein: 25, carbs: 0, fat: 14, category: "protein" },
    "fish": { name: "Ikan", calories: 206, protein: 22, carbs: 0, fat: 13, category: "protein" },
    "salmon": { name: "Salmon", calories: 208, protein: 20, carbs: 0, fat: 13, category: "protein" },
    "tuna": { name: "Tuna", calories: 184, protein: 30, carbs: 0, fat: 6, category: "protein" },
    "cod": { name: "Ikan Kod", calories: 82, protein: 18, carbs: 0, fat: 0.7, category: "protein" },
    "mackerel": { name: "Ikan Makarel", calories: 205, protein: 19, carbs: 0, fat: 14, category: "protein" },
    "sardine": { name: "Sarden", calories: 208, protein: 25, carbs: 0, fat: 11, category: "protein" },
    "trout": { name: "Ikan Trout", calories: 148, protein: 21, carbs: 0, fat: 6, category: "protein" },
    "shrimp": { name: "Udang", calories: 85, protein: 18, carbs: 0.2, fat: 0.5, category: "protein" },
    "crab": { name: "Kepiting", calories: 87, protein: 18, carbs: 0, fat: 1.5, category: "protein" },
    "lobster": { name: "Lobster", calories: 89, protein: 19, carbs: 0.5, fat: 0.5, category: "protein" },
    "oyster": { name: "Tiram", calories: 81, protein: 9, carbs: 5, fat: 3, category: "protein" },
    "mussel": { name: "Kerang Hijau", calories: 86, protein: 12, carbs: 4, fat: 2, category: "protein" },
    "clam": { name: "Kerang", calories: 74, protein: 13, carbs: 2.6, fat: 0.9, category: "protein" },
    "scallop": { name: "Kerang Simping", calories: 111, protein: 21, carbs: 5, fat: 1, category: "protein" },
    "squid": { name: "Cumi-cumi", calories: 92, protein: 16, carbs: 3, fat: 1.4, category: "protein" },
    "octopus": { name: "Gurita", calories: 82, protein: 15, carbs: 2.2, fat: 1, category: "protein" },
    "egg": { name: "Telur", calories: 155, protein: 13, carbs: 1.1, fat: 11, category: "protein" },
    "duck": { name: "Bebek", calories: 337, protein: 19, carbs: 0, fat: 28, category: "protein" },
    "turkey": { name: "Kalkun", calories: 189, protein: 29, carbs: 0, fat: 7, category: "protein" },
    "lamb": { name: "Domba", calories: 294, protein: 25, carbs: 0, fat: 21, category: "protein" },
    "goat": { name: "Kambing", calories: 143, protein: 27, carbs: 0, fat: 3, category: "protein" },
    "venison": { name: "Daging Rusa", calories: 158, protein: 30, carbs: 0, fat: 3.2, category: "protein" },
    "rabbit": { name: "Kelinci", calories: 173, protein: 33, carbs: 0, fat: 3.5, category: "protein" },
    "quail": { name: "Burung Puyuh", calories: 158, protein: 13, carbs: 0, fat: 11, category: "protein" },
    "goose": { name: "Angsa", calories: 371, protein: 16, carbs: 0, fat: 33, category: "protein" },
    "carp": { name: "Ikan Mas", calories: 127, protein: 18, carbs: 0, fat: 5.6, category: "protein" },
    "catfish": { name: "Ikan Lele", calories: 162, protein: 18, carbs: 0, fat: 9, category: "protein" },
    "tilapia": { name: "Ikan Nila", calories: 128, protein: 26, carbs: 0, fat: 2.7, category: "protein" },
    "milkfish": { name: "Ikan Bandeng", calories: 162, protein: 20, carbs: 0, fat: 8, category: "protein" },
    "gourami": { name: "Ikan Gurame", calories: 162, protein: 20, carbs: 0, fat: 8, category: "protein" },
    "snakehead": { name: "Ikan Gabus", calories: 80, protein: 16, carbs: 0, fat: 1, category: "protein" },
    "eel": { name: "Belut", calories: 184, protein: 18, carbs: 0, fat: 12, category: "protein" },
    "frog": { name: "Kodok", calories: 73, protein: 16, carbs: 0, fat: 0.3, category: "protein" },
    "turtle": { name: "Penyu", calories: 89, protein: 20, carbs: 0, fat: 0.5, category: "protein" },
    "tofu": { name: "Tahu", calories: 76, protein: 8, carbs: 2, fat: 4, category: "protein-nabati" },
    "tempeh": { name: "Tempe", calories: 193, protein: 19, carbs: 9, fat: 11, category: "protein-nabati" },
    "soybean": { name: "Kedelai", calories: 446, protein: 36, carbs: 30, fat: 20, category: "protein-nabati" },
    "lentil": { name: "Lentil", calories: 116, protein: 9, carbs: 20, fat: 0.4, category: "protein-nabati" },
    "chickpea": { name: "Kacang Arab", calories: 139, protein: 7, carbs: 23, fat: 2.1, category: "protein-nabati" },
    "kidney bean": { name: "Kacang Merah", calories: 127, protein: 8.7, carbs: 23, fat: 0.5, category: "protein-nabati" },
    "black bean": { name: "Kacang Hitam", calories: 132, protein: 8.9, carbs: 24, fat: 0.5, category: "protein-nabati" },
    "pinto bean": { name: "Kacang Pinto", calories: 143, protein: 9, carbs: 26, fat: 0.9, category: "protein-nabati" },
    "navy bean": { name: "Kacang Navy", calories: 140, protein: 8, carbs: 26, fat: 0.6, category: "protein-nabati" },
    "lima bean": { name: "Kacang Lima", calories: 115, protein: 7.8, carbs: 21, fat: 0.4, category: "protein-nabati" },
    "mung bean": { name: "Kacang Hijau", calories: 105, protein: 7, carbs: 19, fat: 0.4, category: "protein-nabati" },
    "adzuki bean": { name: "Kacang Adzuki", calories: 128, protein: 7.5, carbs: 25, fat: 0.1, category: "protein-nabati" },
    "fava bean": { name: "Kacang Fava", calories: 88, protein: 7.6, carbs: 18, fat: 0.4, category: "protein-nabati" },
    "peanut": { name: "Kacang Tanah", calories: 567, protein: 26, carbs: 16, fat: 49, category: "protein-nabati" },
    "almond": { name: "Almond", calories: 579, protein: 21, carbs: 22, fat: 50, category: "protein-nabati" },
    "walnut": { name: "Kenari", calories: 654, protein: 15, carbs: 14, fat: 65, category: "protein-nabati" },
    "cashew": { name: "Kacang Mete", calories: 553, protein: 18, carbs: 30, fat: 44, category: "protein-nabati" },
    "pecan": { name: "Pecan", calories: 691, protein: 9, carbs: 14, fat: 72, category: "protein-nabati" },
    "pistachio": { name: "Pistachio", calories: 562, protein: 20, carbs: 28, fat: 45, category: "protein-nabati" },
    "hazelnut": { name: "Hazelnut", calories: 628, protein: 15, carbs: 17, fat: 61, category: "protein-nabati" },
    "macadamia": { name: "Macadamia", calories: 718, protein: 8, carbs: 14, fat: 76, category: "protein-nabati" },
    "pine nut": { name: "Kacang Pinus", calories: 673, protein: 14, carbs: 13, fat: 68, category: "protein-nabati" },
    "sunflower seed": { name: "Biji Bunga Matahari", calories: 584, protein: 21, carbs: 20, fat: 51, category: "protein-nabati" },
    "pumpkin seed": { name: "Biji Labu", calories: 559, protein: 30, carbs: 11, fat: 49, category: "protein-nabati" },
    "sesame seed": { name: "Biji Wijen", calories: 573, protein: 18, carbs: 23, fat: 50, category: "protein-nabati" },
    "flaxseed": { name: "Biji Rami", calories: 534, protein: 18, carbs: 29, fat: 42, category: "protein-nabati" },
    "chia seed": { name: "Biji Chia", calories: 486, protein: 17, carbs: 42, fat: 31, category: "protein-nabati" },
    "hemp seed": { name: "Biji Hemp", calories: 553, protein: 32, carbs: 9, fat: 49, category: "protein-nabati" },
    "quinoa": { name: "Quinoa", calories: 120, protein: 4.4, carbs: 21, fat: 1.9, category: "protein-nabati" },
    "buckwheat": { name: "Soba", calories: 343, protein: 13, carbs: 72, fat: 3.4, category: "protein-nabati" },
    "spirulina": { name: "Spirulina", calories: 290, protein: 57, carbs: 24, fat: 8, category: "protein-nabati" },
    "nutritional yeast": { name: "Ragi Nutrisi", calories: 280, protein: 40, carbs: 38, fat: 4, category: "protein-nabati" },
    "rice": { name: "Nasi Putih", calories: 130, protein: 2.7, carbs: 28, fat: 0.3, category: "karbohidrat" },
    "brown rice": { name: "Nasi Merah", calories: 111, protein: 2.6, carbs: 23, fat: 0.9, category: "karbohidrat" },
    "bread": { name: "Roti", calories: 265, protein: 9, carbs: 49, fat: 3.2, category: "karbohidrat" },
    "pasta": { name: "Pasta", calories: 131, protein: 5, carbs: 25, fat: 1, category: "karbohidrat" },
    "noodle": { name: "Mie", calories: 138, protein: 5, carbs: 25, fat: 2, category: "karbohidrat" },
    "oatmeal": { name: "Oatmeal", calories: 68, protein: 2.4, carbs: 12, fat: 1.4, category: "karbohidrat" },
    "wheat": { name: "Gandum", calories: 327, protein: 13, carbs: 71, fat: 2.5, category: "karbohidrat" },
    "barley": { name: "Jelai", calories: 123, protein: 2.3, carbs: 28, fat: 0.4, category: "karbohidrat" },
    "rye": { name: "Gandum Hitam", calories: 338, protein: 10, carbs: 76, fat: 1.6, category: "karbohidrat" },
    "millet": { name: "Milet", calories: 378, protein: 11, carbs: 73, fat: 4.2, category: "karbohidrat" },
    "potato": { name: "Kentang", calories: 77, protein: 2, carbs: 17, fat: 0.1, category: "karbohidrat" },
    "sweet potato": { name: "Ubi Jalar", calories: 86, protein: 1.6, carbs: 20, fat: 0.1, category: "karbohidrat" },
    "yam": { name: "Ubi", calories: 118, protein: 1.5, carbs: 28, fat: 0.2, category: "karbohidrat" },
    "taro": { name: "Talas", calories: 112, protein: 1.5, carbs: 26, fat: 0.2, category: "karbohidrat" },
    "cassava": { name: "Singkong", calories: 160, protein: 1.4, carbs: 38, fat: 0.3, category: "karbohidrat" },
    "sago": { name: "Sagu", calories: 355, protein: 0.2, carbs: 94, fat: 0.2, category: "karbohidrat" },
    "corn rice": { name: "Nasi Jagung", calories: 106, protein: 2.8, carbs: 23, fat: 1.2, category: "karbohidrat" },
    "cassava rice": { name: "Nasi Singkong", calories: 160, protein: 1.4, carbs: 38, fat: 0.3, category: "karbohidrat" },
    "taro rice": { name: "Nasi Talas", calories: 112, protein: 1.5, carbs: 26, fat: 0.2, category: "karbohidrat" },
    "milk": { name: "Susu", calories: 42, protein: 3.4, carbs: 5, fat: 1, category: "susu" },
    "cheese": { name: "Keju", calories: 402, protein: 25, carbs: 1.3, fat: 33, category: "susu" },
    "yogurt": { name: "Yogurt", calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3, category: "susu" },
    "butter": { name: "Mentega", calories: 717, protein: 0.9, carbs: 0.1, fat: 81, category: "susu" },
    "cream": { name: "Krim", calories: 345, protein: 2.1, carbs: 3, fat: 37, category: "susu" },
    "ice cream": { name: "Es Krim", calories: 207, protein: 3.5, carbs: 24, fat: 11, category: "susu" },
    "condensed milk": { name: "Susu Kental Manis", calories: 321, protein: 7.9, carbs: 54, fat: 9, category: "susu" },
    "evaporated milk": { name: "Susu Evaporasi", calories: 134, protein: 6.8, carbs: 10, fat: 8, category: "susu" },
    "powdered milk": { name: "Susu Bubuk", calories: 496, protein: 26, carbs: 38, fat: 27, category: "susu" },
    "goat milk": { name: "Susu Kambing", calories: 69, protein: 3.6, carbs: 4.5, fat: 4.1, category: "susu" },
    "sheep milk": { name: "Susu Domba", calories: 108, protein: 6, carbs: 5.4, fat: 7, category: "susu" },
    "camel milk": { name: "Susu Unta", calories: 46, protein: 3.1, carbs: 5.2, fat: 2.5, category: "susu" },
    "soy milk": { name: "Susu Kedelai", calories: 54, protein: 3.3, carbs: 6, fat: 1.8, category: "susu" },
    "almond milk": { name: "Susu Almond", calories: 17, protein: 0.6, carbs: 0.6, fat: 1.5, category: "susu" },
    "coconut milk": { name: "Santan", calories: 230, protein: 2.3, carbs: 6, fat: 24, category: "susu" },
    "oat milk": { name: "Susu Oat", calories: 45, protein: 1, carbs: 7, fat: 1.5, category: "susu" },
    "rice milk": { name: "Susu Beras", calories: 47, protein: 0.3, carbs: 9, fat: 1, category: "susu" },
    "hemp milk": { name: "Susu Hemp", calories: 70, protein: 3, carbs: 1, fat: 6, category: "susu" },
    "cashew milk": { name: "Susu Mete", calories: 25, protein: 0.9, carbs: 1.3, fat: 2, category: "susu" },
    "pizza": { name: "Pizza", calories: 266, protein: 11, carbs: 33, fat: 10, category: "cepat-saji" },
    "hamburger": { name: "Hamburger", calories: 295, protein: 17, carbs: 24, fat: 14, category: "cepat-saji" },
    "sandwich": { name: "Sandwich", calories: 250, protein: 10, carbs: 26, fat: 12, category: "cepat-saji" },
    "hot dog": { name: "Hot Dog", calories: 290, protein: 10, carbs: 4, fat: 26, category: "cepat-saji" },
    "french fries": { name: "Kentang Goreng", calories: 312, protein: 3.4, carbs: 41, fat: 15, category: "cepat-saji" },
    "fried chicken": { name: "Ayam Goreng", calories: 246, protein: 25, carbs: 9, fat: 12, category: "cepat-saji" },
    "chicken nugget": { name: "Nugget Ayam", calories: 296, protein: 15, carbs: 15, fat: 20, category: "cepat-saji" },
    "fish and chips": { name: "Fish and Chips", calories: 595, protein: 22, carbs: 57, fat: 31, category: "cepat-saji" },
    "taco": { name: "Taco", calories: 226, protein: 9, carbs: 20, fat: 12, category: "cepat-saji" },
    "burrito": { name: "Burrito", calories: 206, protein: 6, carbs: 27, fat: 8, category: "cepat-saji" },
    "sushi": { name: "Sushi", calories: 150, protein: 3, carbs: 30, fat: 0.5, category: "cepat-saji" },
    "ramen": { name: "Ramen", calories: 436, protein: 16, carbs: 57, fat: 17, category: "cepat-saji" },
    "dumpling": { name: "Bakpao", calories: 40, protein: 1.4, carbs: 6, fat: 1, category: "cepat-saji" },
    "spring roll": { name: "Lumpia", calories: 200, protein: 8, carbs: 25, fat: 7, category: "cepat-saji" },
    "samosa": { name: "Samosa", calories: 262, protein: 4, carbs: 27, fat: 15, category: "cepat-saji" },
    "nasi goreng": { name: "Nasi Goreng", calories: 267, protein: 8, carbs: 35, fat: 10, category: "indonesia" },
    "gado gado": { name: "Gado-gado", calories: 180, protein: 6, carbs: 20, fat: 8, category: "indonesia" },
    "sate ayam": { name: "Sate Ayam", calories: 149, protein: 16, carbs: 3, fat: 8, category: "indonesia" },
    "rendang": { name: "Rendang", calories: 193, protein: 25, carbs: 2, fat: 9, category: "indonesia" },
    "soto ayam": { name: "Soto Ayam", calories: 145, protein: 12, carbs: 10, fat: 7, category: "indonesia" },
    "bakso": { name: "Bakso", calories: 127, protein: 12, carbs: 8, fat: 5, category: "indonesia" },
    "martabak": { name: "Martabak", calories: 320, protein: 11, carbs: 35, fat: 15, category: "indonesia" },
    "pempek": { name: "Pempek", calories: 156, protein: 8, carbs: 25, fat: 3, category: "indonesia" },
    "ketoprak": { name: "Ketoprak", calories: 195, protein: 7, carbs: 28, fat: 6, category: "indonesia" },
    "batagor": { name: "Batagor", calories: 210, protein: 10, carbs: 22, fat: 9, category: "indonesia" },
    "siomay": { name: "Siomay", calories: 85, protein: 6, carbs: 8, fat: 3, category: "indonesia" },
    "lontong sayur": { name: "Lontong Sayur", calories: 180, protein: 5, carbs: 25, fat: 7, category: "indonesia" },
    "pecel lele": { name: "Pecel Lele", calories: 250, protein: 20, carbs: 15, fat: 12, category: "indonesia" },
    "ayam goreng": { name: "Ayam Goreng", calories: 246, protein: 25, carbs: 9, fat: 12, category: "indonesia" },
    "ayam bakar": { name: "Ayam Bakar", calories: 220, protein: 26, carbs: 5, fat: 10, category: "indonesia" },
    "ikan bakar": { name: "Ikan Bakar", calories: 180, protein: 22, carbs: 2, fat: 9, category: "indonesia" },
    "sambal": { name: "Sambal", calories: 120, protein: 2, carbs: 10, fat: 8, category: "indonesia" },
    "tempe goreng": { name: "Tempe Goreng", calories: 250, protein: 15, carbs: 15, fat: 15, category: "indonesia" },
    "tahu goreng": { name: "Tahu Goreng", calories: 150, protein: 10, carbs: 5, fat: 10, category: "indonesia" },
    "perkedel": { name: "Perkedel", calories: 120, protein: 3, carbs: 15, fat: 5, category: "indonesia" },
    "opor ayam": { name: "Opor Ayam", calories: 280, protein: 20, carbs: 8, fat: 18, category: "indonesia" },
    "gulai ayam": { name: "Gulai Ayam", calories: 270, protein: 22, carbs: 7, fat: 17, category: "indonesia" },
    "sayur asem": { name: "Sayur Asem", calories: 45, protein: 2, carbs: 8, fat: 1, category: "indonesia" },
    "sayur lodeh": { name: "Sayur Lodeh", calories: 80, protein: 3, carbs: 10, fat: 3, category: "indonesia" },
    "karedok": { name: "Karedok", calories: 60, protein: 3, carbs: 8, fat: 2, category: "indonesia" },
    "rujak": { name: "Rujak", calories: 85, protein: 1, carbs: 20, fat: 0.5, category: "indonesia" },
    "ketupat": { name: "Ketupat", calories: 180, protein: 4, carbs: 40, fat: 0.5, category: "indonesia" },
    "lepet": { name: "Lepet", calories: 160, protein: 3, carbs: 35, fat: 1, category: "indonesia" },
    "lumpia": { name: "Lumpia", calories: 200, protein: 8, carbs: 25, fat: 7, category: "indonesia" },
    "pastel": { name: "Pastel", calories: 180, protein: 5, carbs: 20, fat: 8, category: "indonesia" },
    "risoles": { name: "Risoles", calories: 220, protein: 7, carbs: 22, fat: 11, category: "indonesia" },
    "lemper": { name: "Lemper", calories: 150, protein: 5, carbs: 25, fat: 3, category: "indonesia" },
    "nasi kuning": { name: "Nasi Kuning", calories: 190, protein: 4, carbs: 35, fat: 4, category: "indonesia" },
    "nasi uduk": { name: "Nasi Uduk", calories: 210, protein: 5, carbs: 35, fat: 6, category: "indonesia" },
    "nasi liwet": { name: "Nasi Liwet", calories: 200, protein: 5, carbs: 35, fat: 5, category: "indonesia" },
    "nasi padang": { name: "Nasi Padang", calories: 400, protein: 20, carbs: 45, fat: 15, category: "indonesia" },
    "sate padang": { name: "Sate Padang", calories: 180, protein: 18, carbs: 5, fat: 9, category: "indonesia" },
    "soto betawi": { name: "Soto Betawi", calories: 280, protein: 15, carbs: 12, fat: 18, category: "indonesia" },
    "soto madura": { name: "Soto Madura", calories: 220, protein: 16, carbs: 15, fat: 10, category: "indonesia" },
    "rawon": { name: "Rawon", calories: 250, protein: 20, carbs: 10, fat: 14, category: "indonesia" },
    "sop buntut": { name: "Sop Buntut", calories: 320, protein: 25, carbs: 8, fat: 20, category: "indonesia" },
    "gudeg": { name: "Gudeg", calories: 280, protein: 12, carbs: 40, fat: 8, category: "indonesia" },
    "lumpia semarang": { name: "Lumpia Semarang", calories: 220, protein: 8, carbs: 25, fat: 9, category: "indonesia" },
    "tekwan": { name: "Tekwan", calories: 120, protein: 10, carbs: 15, fat: 3, category: "indonesia" },
    "mie aceh": { name: "Mie Aceh", calories: 350, protein: 15, carbs: 45, fat: 12, category: "indonesia" },
    "mie jawa": { name: "Mie Jawa", calories: 280, protein: 12, carbs: 40, fat: 8, category: "indonesia" },
    "laksa": { name: "Laksa", calories: 300, protein: 12, carbs: 35, fat: 12, category: "indonesia" },
    "soto banjar": { name: "Soto Banjar", calories: 240, protein: 15, carbs: 20, fat: 10, category: "indonesia" },
    "pallubasa": { name: "Pallubasa", calories: 280, protein: 20, carbs: 8, fat: 18, category: "indonesia" },
    "coto makassar": { name: "Coto Makassar", calories: 260, protein: 22, carbs: 10, fat: 14, category: "indonesia" },
    "konro": { name: "Konro", calories: 320, protein: 25, carbs: 5, fat: 22, category: "indonesia" },
    "barobbo": { name: "Barobbo", calories: 180, protein: 8, carbs: 25, fat: 5, category: "indonesia" },
    "kapurung": { name: "Kapurung", calories: 220, protein: 6, carbs: 35, fat: 6, category: "indonesia" },
    "papeda": { name: "Papeda", calories: 120, protein: 1, carbs: 28, fat: 0.5, category: "indonesia" },
    "ikan kuah kuning": { name: "Ikan Kuah Kuning", calories: 180, protein: 20, carbs: 5, fat: 8, category: "indonesia" },
    "coffee": { name: "Kopi", calories: 1, protein: 0.1, carbs: 0, fat: 0, category: "minuman" },
    "tea": { name: "Teh", calories: 1, protein: 0, carbs: 0.3, fat: 0, category: "minuman" },
    "orange juice": { name: "Jus Jeruk", calories: 45, protein: 0.7, carbs: 10, fat: 0.2, category: "minuman" },
    "apple juice": { name: "Jus Apel", calories: 46, protein: 0.1, carbs: 11, fat: 0.1, category: "minuman" },
    "grape juice": { name: "Jus Anggur", calories: 60, protein: 0.5, carbs: 15, fat: 0.1, category: "minuman" },
    "pineapple juice": { name: "Jus Nanas", calories: 53, protein: 0.4, carbs: 13, fat: 0.1, category: "minuman" },
    "tomato juice": { name: "Jus Tomat", calories: 17, protein: 0.9, carbs: 4, fat: 0.1, category: "minuman" },
    "carrot juice": { name: "Jus Wortel", calories: 40, protein: 0.9, carbs: 9, fat: 0.2, category: "minuman" },
    "coconut water": { name: "Air Kelapa", calories: 19, protein: 0.7, carbs: 3.7, fat: 0.2, category: "minuman" },
    "soda": { name: "Soda", calories: 41, protein: 0, carbs: 11, fat: 0, category: "minuman" },
    "cola": { name: "Cola", calories: 42, protein: 0, carbs: 11, fat: 0, category: "minuman" },
    "energy drink": { name: "Minuman Energi", calories: 45, protein: 0, carbs: 11, fat: 0, category: "minuman" },
    "sports drink": { name: "Minuman Olahraga", calories: 24, protein: 0, carbs: 6, fat: 0, category: "minuman" },
    "beer": { name: "Bir", calories: 43, protein: 0.5, carbs: 3.6, fat: 0, category: "minuman" },
    "wine": { name: "Anggur", calories: 83, protein: 0.1, carbs: 2.6, fat: 0, category: "minuman" },
    "whiskey": { name: "Whiskey", calories: 250, protein: 0, carbs: 0.1, fat: 0, category: "minuman" },
    "vodka": { name: "Vodka", calories: 231, protein: 0, carbs: 0, fat: 0, category: "minuman" },
    "rum": { name: "Rum", calories: 231, protein: 0, carbs: 0, fat: 0, category: "minuman" },
    "tequila": { name: "Tequila", calories: 231, protein: 0, carbs: 0, fat: 0, category: "minuman" },
    "gin": { name: "Gin", calories: 263, protein: 0, carbs: 0, fat: 0, category: "minuman" },
    "brandy": { name: "Brandy", calories: 231, protein: 0, carbs: 0, fat: 0, category: "minuman" },
    "champagne": { name: "Champagne", calories: 84, protein: 0.1, carbs: 1.5, fat: 0, category: "minuman" },
    "sake": { name: "Sake", calories: 134, protein: 0.5, carbs: 5, fat: 0, category: "minuman" },
    "chocolate": { name: "Cokelat", calories: 546, protein: 4.9, carbs: 61, fat: 31, category: "camilan" },
    "biscuit": { name: "Biskuit", calories: 460, protein: 6, carbs: 72, fat: 16, category: "camilan" },
    "cake": { name: "Kue", calories: 367, protein: 5, carbs: 53, fat: 15, category: "camilan" },
    "donut": { name: "Donat", calories: 452, protein: 6, carbs: 51, fat: 25, category: "camilan" },
    "cookie": { name: "Kukis", calories: 502, protein: 6, carbs: 65, fat: 24, category: "camilan" },
    "pudding": { name: "Puding", calories: 130, protein: 3, carbs: 25, fat: 2, category: "camilan" },
    "jelly": { name: "Jeli", calories: 62, protein: 1.2, carbs: 15, fat: 0, category: "camilan" },
    "candy": { name: "Permen", calories: 394, protein: 0, carbs: 98, fat: 0.2, category: "camilan" },
    "gum": { name: "Permen Karet", calories: 360, protein: 0, carbs: 97, fat: 0.3, category: "camilan" },
    "marshmallow": { name: "Marshmallow", calories: 318, protein: 1.8, carbs: 81, fat: 0.2, category: "camilan" },
    "popcorn": { name: "Popcorn", calories: 387, protein: 13, carbs: 78, fat: 5, category: "camilan" },
    "potato chip": { name: "Keripik Kentang", calories: 536, protein: 7, carbs: 53, fat: 35, category: "camilan" },
    "tortilla chip": { name: "Keripik Tortilla", calories: 497, protein: 7, carbs: 67, fat: 24, category: "camilan" },
    "pretzel": { name: "Pretzel", calories: 380, protein: 9, carbs: 80, fat: 4, category: "camilan" },
    "cracker": { name: "Kracker", calories: 504, protein: 7, carbs: 61, fat: 26, category: "camilan" },
    "granola bar": { name: "Granola Bar", calories: 471, protein: 10, carbs: 64, fat: 20, category: "camilan" },
    "energy bar": { name: "Energy Bar", calories: 386, protein: 15, carbs: 45, fat: 16, category: "camilan" },
    "protein bar": { name: "Protein Bar", calories: 400, protein: 20, carbs: 40, fat: 15, category: "camilan" },
    "trail mix": { name: "462", protein: 14, carbs: 45, fat: 29, category: "camilan" },
    "nut mix": { name: "Campuran Kacang", calories: 607, protein: 20, carbs: 21, fat: 53, category: "camilan" },
    "dried fruit": { name: "Buah Kering", calories: 359, protein: 3, carbs: 93, fat: 1, category: "camilan" },
    "fruit leather": { name: "Leather Buah", calories: 350, protein: 1, carbs: 88, fat: 0.5, category: "camilan" },
    "yogurt covered": { name: "Yogurt Covered", calories: 500, protein: 6, carbs: 65, fat: 25, category: "camilan" },
    "chocolate covered": { name: "Chocolate Covered", calories: 550, protein: 5, carbs: 60, fat: 32, category: "camilan" },
    "salt": { name: "Garam", calories: 0, protein: 0, carbs: 0, fat: 0, category: "bumbu" },
    "sugar": { name: "Gula", calories: 387, protein: 0, carbs: 100, fat: 0, category: "bumbu" },
    "honey": { name: "Madu", calories: 304, protein: 0.3, carbs: 82, fat: 0, category: "bumbu" },
    "maple syrup": { name: "Sirup Maple", calories: 260, protein: 0, carbs: 67, fat: 0.1, category: "bumbu" },
    "molasses": { name: "Molases", calories: 290, protein: 0, carbs: 75, fat: 0.1, category: "bumbu" },
    "agave": { name: "Agave", calories: 310, protein: 0, carbs: 76, fat: 0.5, category: "bumbu" },
    "soy sauce": { name: "Kecap", calories: 53, protein: 8, carbs: 5, fat: 0.1, category: "bumbu" },
    "fish sauce": { name: "Kecap Ikan", calories: 35, protein: 5, carbs: 3.6, fat: 0, category: "bumbu" },
    "oyster sauce": { name: "Kecap Tiram", calories: 51, protein: 1.4, carbs: 11, fat: 0.1, category: "bumbu" },
    "hoisin sauce": { name: "Saus Hoisin", calories: 220, protein: 3.3, carbs: 44, fat: 3.4, category: "bumbu" },
    "teriyaki sauce": { name: "Saus Teriyaki", calories: 89, protein: 5.6, carbs: 15, fat: 0, category: "bumbu" },
    "worcestershire sauce": { name: "Saus Worcestershire", calories: 78, protein: 0, carbs: 20, fat: 0, category: "bumbu" },
    "ketchup": { name: "Kecap Inggris", calories: 101, protein: 1.3, carbs: 25, fat: 0.1, category: "bumbu" },
    "mayonnaise": { name: "Mayones", calories: 724, protein: 1, carbs: 0.6, fat: 80, category: "bumbu" },
    "mustard": { name: "Mustard", calories: 66, protein: 4.4, carbs: 5.8, fat: 3.3, category: "bumbu" },
    "hot sauce": { name: "Saus Pedas", calories: 36, protein: 1.3, carbs: 7.2, fat: 0.6, category: "bumbu" },
    "chili": { name: "Cabe", calories: 40, protein: 2, carbs: 9, fat: 0.4, category: "bumbu" },
    "ginger": { name: "Jahe", calories: 80, protein: 1.8, carbs: 18, fat: 0.8, category: "bumbu" },
    "turmeric": { name: "Kunyit", calories: 354, protein: 8, carbs: 65, fat: 10, category: "bumbu" },
    "lemongrass": { name: "Serai", calories: 99, protein: 1.8, carbs: 25, fat: 0.5, category: "bumbu" },
    "galangal": { name: "Lengkuas", calories: 80, protein: 2, carbs: 18, fat: 1, category: "bumbu" },
    "cinnamon": { name: "Kayu Manis", calories: 247, protein: 4, carbs: 81, fat: 1.2, category: "bumbu" },
    "nutmeg": { name: "Pala", calories: 525, protein: 6, carbs: 49, fat: 36, category: "bumbu" },
    "clove": { name: "Cengkeh", calories: 274, protein: 6, carbs: 65, fat: 13, category: "bumbu" },
    "cardamom": { name: "Kapulaga", calories: 311, protein: 11, carbs: 68, fat: 7, category: "bumbu" },
    "cumin": { name: "Jinten", calories: 375, protein: 18, carbs: 44, fat: 22, category: "bumbu" },
    "coriander": { name: "Ketumbar", calories: 298, protein: 12, carbs: 55, fat: 18, category: "bumbu" },
    "fennel": { name: "Adas", calories: 345, protein: 15, carbs: 52, fat: 14, category: "bumbu" },
    "star anise": { name: "Bunga Lawang", calories: 337, protein: 18, carbs: 50, fat: 16, category: "bumbu" },
    "vanilla": { name: "Vanila", calories: 288, protein: 0.1, carbs: 13, fat: 0.1, category: "bumbu" },
    "pepper": { name: "Merica", calories: 251, protein: 10, carbs: 64, fat: 3.3, category: "bumbu" },
    "paprika": { name: "Paprika", calories: 282, protein: 14, carbs: 54, fat: 13, category: "bumbu" },
    "chili powder": { name: "Bubuk Cabe", calories: 282, protein: 14, carbs: 49, fat: 14, category: "bumbu" },
    "curry powder": { name: "Bubuk Kari", calories: 325, protein: 14, carbs: 58, fat: 14, category: "bumbu" },
    "garlic powder": { name: "Bubuk Bawang Putih", calories: 331, protein: 17, carbs: 73, fat: 0.7, category: "bumbu" },
    "onion powder": { name: "Bubuk Bawang Bombay", calories: 341, protein: 10, carbs: 79, fat: 1, category: "bumbu" },
    "vinegar": { name: "Cuka", calories: 18, protein: 0, carbs: 0.9, fat: 0, category: "bumbu" },
    "olive oil": { name: "Minyak Zaitun", calories: 884, protein: 0, carbs: 0, fat: 100, category: "bumbu" },
    "coconut oil": { name: "Minyak Kelapa", calories: 862, protein: 0, carbs: 0, fat: 100, category: "bumbu" },
    "vegetable oil": { name: "Minyak Sayur", calories: 884, protein: 0, carbs: 0, fat: 100, category: "bumbu" },
    "margarine": { name: "Margarin", calories: 717, protein: 0.2, carbs: 0.7, fat: 81, category: "bumbu" },
    "lard": { name: "Lemak Babi", calories: 902, protein: 0, carbs: 0, fat: 100, category: "bumbu" },
    "tallow": { name: "Lemak Sapi", calories: 902, protein: 0, carbs: 0, fat: 100, category: "bumbu" },
    "ghee": { name: "Ghee", calories: 900, protein: 0, carbs: 0, fat: 100, category: "bumbu" }
};

let foodHistory = JSON.parse(localStorage.getItem('foodHistory')) || [];
let dailyTotals = JSON.parse(localStorage.getItem('dailyTotals')) || {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
};

let calculatorData = JSON.parse(localStorage.getItem('calculatorData')) || {
    age: 25,
    gender: 'male',
    weight: 70,
    height: 170,
    activity: 1.55,
    bmr: 1662,
    dailyCalories: 2576
};

let model = null;
let isModelLoading = true;
let modelLoadAttempts = 0;
const MAX_MODEL_LOAD_ATTEMPTS = 5;

let stream = null;
let isDetecting = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadCalculatorData();
    updateFoodHistory();
    updateDailyTotals();
    loadAIModel();
    initializeCameraTabs();
    initializeFoodSearch();
});

function initializeApp() {
    document.getElementById('calculate-btn').addEventListener('click', calculateCalories);
    
    document.getElementById('age').addEventListener('input', handleInputChange);
    document.getElementById('weight').addEventListener('input', handleInputChange);
    document.getElementById('height').addEventListener('input', handleInputChange);
    document.getElementById('activity').addEventListener('change', handleInputChange);
    
    document.querySelectorAll('input[name="gender"]').forEach(radio => {
        radio.addEventListener('change', handleInputChange);
    });
    
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('food-image');
    
    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('drop', handleDrop);
    fileInput.addEventListener('change', handleFileSelect);
    
    document.getElementById('analyze-btn').addEventListener('click', analyzeFoodImage);
    document.getElementById('remove-image').addEventListener('click', removeImage);
    document.getElementById('add-to-history').addEventListener('click', addSelectedFoodToHistory);
    document.getElementById('clear-history').addEventListener('click', clearFoodHistory);
    
    document.addEventListener('click', function(e) {
        if (e.target.matches('#retry-model-btn')) {
            modelLoadAttempts = 0;
            loadAIModel();
        }
    });
}

function initializeCameraTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const uploadContainer = document.getElementById('upload-container');
    const cameraContainer = document.getElementById('camera-container');
    const searchContainer = document.getElementById('search-container');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.dataset.tab === 'upload') {
                uploadContainer.classList.remove('hidden');
                cameraContainer.classList.add('hidden');
                searchContainer.classList.add('hidden');
                stopCamera();
            } else if (btn.dataset.tab === 'camera') {
                uploadContainer.classList.add('hidden');
                cameraContainer.classList.remove('hidden');
                searchContainer.classList.add('hidden');
            } else if (btn.dataset.tab === 'search') {
                uploadContainer.classList.add('hidden');
                cameraContainer.classList.add('hidden');
                searchContainer.classList.remove('hidden');
                stopCamera();
            }
        });
    });
    
    document.getElementById('start-camera-btn').addEventListener('click', startCamera);
    document.getElementById('capture-btn').addEventListener('click', captureFromCamera);
    document.getElementById('stop-camera-btn').addEventListener('click', stopCamera);
}

async function startCamera() {
    try {
        const video = document.getElementById('camera-video');
        const startBtn = document.getElementById('start-camera-btn');
        const captureBtn = document.getElementById('capture-btn');
        const stopBtn = document.getElementById('stop-camera-btn');
        
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } 
        });
        
        video.srcObject = stream;
        
        video.onloadedmetadata = () => {
            const canvas = document.getElementById('detection-canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            
            startBtn.classList.add('hidden');
            captureBtn.classList.remove('hidden');
            stopBtn.classList.remove('hidden');
            
            showNotification('Kamera diaktifkan', 'success');
        };
        
    } catch (error) {
        console.error('Error accessing camera:', error);
        showNotification('Tidak dapat mengakses kamera. Periksa izin kamera.', 'error');
    }
}

function stopCamera() {
    const video = document.getElementById('camera-video');
    const startBtn = document.getElementById('start-camera-btn');
    const captureBtn = document.getElementById('capture-btn');
    const stopBtn = document.getElementById('stop-camera-btn');
    
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
    
    isDetecting = false;
    
    video.srcObject = null;
    
    startBtn.classList.remove('hidden');
    captureBtn.classList.add('hidden');
    stopBtn.classList.add('hidden');
}

function initializeFoodSearch() {
    const searchInput = document.getElementById('food-search');
    const searchBtn = document.getElementById('search-btn');
    const categoryFilter = document.getElementById('category-filter');
    const searchResults = document.getElementById('search-results');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    categoryFilter.addEventListener('change', performSearch);
    
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            if (searchInput.value.trim()) {
                performSearch();
            } else {
                showEmptySearchMessage();
            }
        }, 300);
    });
}

function performSearch() {
    const searchInput = document.getElementById('food-search');
    const categoryFilter = document.getElementById('category-filter');
    const searchResults = document.getElementById('search-results');
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    
    if (!searchTerm) {
        showEmptySearchMessage();
        return;
    }
    
    const results = [];
    
    for (const [key, food] of Object.entries(foodNutritionDatabase)) {
        if (selectedCategory !== 'all' && food.category !== selectedCategory) {
            continue;
        }
        
        const nameMatch = food.name.toLowerCase().includes(searchTerm);
        const keywordMatch = food.keywords && food.keywords.some(keyword => 
            keyword.toLowerCase().includes(searchTerm)
        );
        
        if (nameMatch || keywordMatch) {
            results.push(food);
        }
    }
    
    displaySearchResults(results, searchTerm);
}

function displaySearchResults(results, searchTerm) {
    const searchResults = document.getElementById('search-results');
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="empty-message">
                <i class="fas fa-search"></i>
                <p>Tidak ada makanan ditemukan untuk "${searchTerm}"</p>
                <p>Coba gunakan kata kunci yang berbeda atau periksa filter kategori</p>
            </div>
        `;
        return;
    }
    
    results.sort((a, b) => {
        const aExactMatch = a.name.toLowerCase() === searchTerm.toLowerCase();
        const bExactMatch = b.name.toLowerCase() === searchTerm.toLowerCase();
        
        if (aExactMatch && !bExactMatch) return -1;
        if (!aExactMatch && bExactMatch) return 1;
        
        return a.name.localeCompare(b.name);
    });
    
    searchResults.innerHTML = '';
    
    results.forEach(food => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        resultItem.innerHTML = `
            <div class="search-result-food">
                <div class="search-result-name">${food.name}</div>
                <div class="search-result-category">${getCategoryDisplayName(food.category)}</div>
            </div>
            <div class="search-result-nutrition">
                <div class="search-result-calories">${food.calories} kkal</div>
                <div class="search-result-macros">P: ${food.protein}g | K: ${food.carbs}g | L: ${food.fat}g</div>
            </div>
        `;
        
        resultItem.addEventListener('click', () => {
            selectFoodFromSearch(food);
        });
        
        searchResults.appendChild(resultItem);
    });
}

function showEmptySearchMessage() {
    const searchResults = document.getElementById('search-results');
    searchResults.innerHTML = `
        <div class="empty-message">
            <i class="fas fa-search"></i>
            <p>Masukkan nama makanan untuk mencari nutrisinya</p>
        </div>
    `;
}

function selectFoodFromSearch(food) {
    displayNutritionResults(food);
    
    document.getElementById('nutrition-result').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
    
    showNotification(`${food.name} dipilih. Lihat analisis nutrisi di bawah.`, 'success');
}

function getCategoryDisplayName(category) {
    const categoryNames = {
        'buah': 'Buah-buahan',
        'sayuran': 'Sayuran',
        'protein': 'Protein Hewani',
        'protein-nabati': 'Protein Nabati',
        'karbohidrat': 'Karbohidrat',
        'susu': 'Susu & Produk Susu',
        'cepat-saji': 'Makanan Cepat Saji',
        'indonesia': 'Makanan Indonesia',
        'minuman': 'Minuman',
        'camilan': 'Camilan & Penutup',
        'bumbu': 'Bumbu & Rempah'
    };
    
    return categoryNames[category] || category;
}

function captureFromCamera() {
    const video = document.getElementById('camera-video');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const imageDataUrl = canvas.toDataURL('image/png');
    
    document.getElementById('preview-img').src = imageDataUrl;
    document.getElementById('upload-area').classList.add('hidden');
    document.getElementById('image-preview').classList.remove('hidden');
    
    document.querySelector('.tab-btn[data-tab="upload"]').click();
    
    stopCamera();
    
    if (!isModelLoading && model) {
        document.getElementById('analyze-btn').classList.remove('hidden');
    }
    
    showNotification('Gambar berhasil diambil dari kamera', 'success');
}

function loadCalculatorData() {
    document.getElementById('age').value = calculatorData.age;
    document.getElementById('weight').value = calculatorData.weight;
    document.getElementById('height').value = calculatorData.height;
    document.getElementById('activity').value = calculatorData.activity;
    
    document.querySelector(`input[name="gender"][value="${calculatorData.gender}"]`).checked = true;
    
    document.getElementById('bmr-result').textContent = calculatorData.bmr;
    document.getElementById('calorie-result').textContent = calculatorData.dailyCalories;
    document.getElementById('daily-goal').textContent = calculatorData.dailyCalories;
    
    updateProgressBar();
}

function handleInputChange() {
    const age = parseInt(document.getElementById('age').value) || 25;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const weight = parseFloat(document.getElementById('weight').value) || 70;
    const height = parseFloat(document.getElementById('height').value) || 170;
    const activity = parseFloat(document.getElementById('activity').value);
    
    calculatorData.age = age;
    calculatorData.gender = gender;
    calculatorData.weight = weight;
    calculatorData.height = height;
    calculatorData.activity = activity;
    
    localStorage.setItem('calculatorData', JSON.stringify(calculatorData));
}

async function loadAIModel() {
    const modelStatus = document.getElementById('model-status');
    
    if (modelLoadAttempts >= MAX_MODEL_LOAD_ATTEMPTS) {
        modelStatus.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i> 
            <span>Model AI tidak dapat dimuat. </span>
            <button id="retry-model-btn" class="btn-link">Coba lagi</button>
        `;
        isModelLoading = false;
        return;
    }

    try {
        modelStatus.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memuat model ... (Percobaan ' + (modelLoadAttempts + 1) + '/' + MAX_MODEL_LOAD_ATTEMPTS + ')';
        modelLoadAttempts++;
        
        let modelLoaded = false;
        
        try {
            model = await mobilenet.load({
                version: 2,
                alpha: 0.25
            });
            modelLoaded = true;
        } catch (e) {
            console.log('Pendekatan 1 gagal:', e);
        }
        
        if (!modelLoaded) {
            try {
                model = await mobilenet.load({
                    version: 2,
                    alpha: 0.5
                });
                modelLoaded = true;
            } catch (e) {
                console.log('Pendekatan 2 gagal:', e);
            }
        }
        
        if (!modelLoaded) {
            try {
                model = await mobilenet.load({
                    version: 2,
                    alpha: 0.75
                });
                modelLoaded = true;
            } catch (e) {
                console.log('Pendekatan 3 gagal:', e);
            }
        }
        
        if (!modelLoaded) {
            try {
                model = await mobilenet.load({
                    version: 1,
                    alpha: 1.0
                });
                modelLoaded = true;
            } catch (e) {
                console.log('Pendekatan 4 gagal:', e);
            }
        }
        
        if (modelLoaded && model) {
            isModelLoading = false;
            modelStatus.innerHTML = '<i class="fas fa-check-circle"></i> Model siap digunakan!';
            modelStatus.classList.add('ready');
            console.log('Model berhasil dimuat');
            
            const imagePreview = document.getElementById('image-preview');
            if (!imagePreview.classList.contains('hidden')) {
                document.getElementById('analyze-btn').classList.remove('hidden');
            }
        } else {
            throw new Error('Semua pendekatan loading model gagal');
        }
        
    } catch (error) {
        console.error('Error loading model:', error);
        modelStatus.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i> 
            <span>Gagal memuat model. </span>
            <button id="retry-model-btn" class="btn-link">Coba lagi</button>
        `;
        
        setTimeout(() => {
            if (modelLoadAttempts < MAX_MODEL_LOAD_ATTEMPTS) {
                loadAIModel();
            }
        }, 3000);
    }
}

function calculateCalories() {
    const age = parseInt(document.getElementById('age').value) || 25;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const weight = parseFloat(document.getElementById('weight').value) || 70;
    const height = parseFloat(document.getElementById('height').value) || 170;
    const activity = parseFloat(document.getElementById('activity').value);
    
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    const dailyCalories = Math.round(bmr * activity);
    
    calculatorData.bmr = Math.round(bmr);
    calculatorData.dailyCalories = dailyCalories;
    
    localStorage.setItem('calculatorData', JSON.stringify(calculatorData));
    
    document.getElementById('bmr-result').textContent = Math.round(bmr);
    document.getElementById('calorie-result').textContent = dailyCalories;
    document.getElementById('daily-goal').textContent = dailyCalories;
    
    updateProgressBar();
    
    showNotification('Kebutuhan kalori harian telah diperbarui', 'success');
}

function updateProgressBar() {
    const totalCalories = parseInt(document.getElementById('total-calories').textContent) || 0;
    const dailyGoal = parseInt(document.getElementById('daily-goal').textContent) || 2000;
    
    const percentage = Math.min(100, (totalCalories / dailyGoal) * 100);
    document.getElementById('calories-progress').style.width = `${percentage}%`;
}

function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'copy';
    document.getElementById('upload-area').style.borderColor = '#4CAF50';
    document.getElementById('upload-area').style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('upload-area').style.borderColor = '#e0e0e0';
    document.getElementById('upload-area').style.backgroundColor = '';
    
    const files = e.dataTransfer.files;
    if (files.length) {
        handleFiles(files);
    }
}

function handleFileSelect(e) {
    const files = e.target.files;
    if (files.length) {
        handleFiles(files);
    }
}

function handleFiles(files) {
    const file = files[0];
    if (!file.type.match('image.*')) {
        alert('Harap pilih file gambar!');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('preview-img').src = e.target.result;
        document.getElementById('upload-area').classList.add('hidden');
        document.getElementById('image-preview').classList.remove('hidden');
        
        if (!isModelLoading && model) {
            document.getElementById('analyze-btn').classList.remove('hidden');
        }
    };
    reader.readAsDataURL(file);
}

function removeImage() {
    document.getElementById('food-image').value = '';
    document.getElementById('upload-area').classList.remove('hidden');
    document.getElementById('image-preview').classList.add('hidden');
    document.getElementById('analyze-btn').classList.add('hidden');
    document.getElementById('detection-result').classList.add('hidden');
    document.getElementById('nutrition-result').classList.add('hidden');
}

function displayNutritionResults(food) {
    document.getElementById('selected-food-name').textContent = food.name;
    document.getElementById('nutrition-calories').textContent = food.calories;
    document.getElementById('nutrition-protein').textContent = food.protein;
    document.getElementById('nutrition-carbs').textContent = food.carbs;
    document.getElementById('nutrition-fat').textContent = food.fat;
    
    document.getElementById('nutrition-result').classList.remove('hidden');
    
    window.selectedFood = food;
}

function preprocessImage(imageElement) {
    return tf.tidy(() => {
        let tensor = tf.browser.fromPixels(imageElement);
        
        tensor = tf.image.resizeBilinear(tensor, [224, 224]);
        
        tensor = tensor.div(255.0);
        
        tensor = tensor.expandDims(0);
        
        return tensor;
    });
}

function enhanceImage(imageElement) {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = imageElement.naturalWidth;
        canvas.height = imageElement.naturalHeight;
        
        ctx.drawImage(imageElement, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        const contrast = 1.2;
        const brightness = 10;
        
        for (let i = 0; i < data.length; i += 4) {
            data[i] = ((data[i] - 128) * contrast) + 128 + brightness;
            data[i + 1] = ((data[i + 1] - 128) * contrast) + 128 + brightness;
            data[i + 2] = ((data[i + 2] - 128) * contrast) + 128 + brightness;
            
            data[i] = Math.max(0, Math.min(255, data[i]));
            data[i + 1] = Math.max(0, Math.min(255, data[i + 1]));
            data[i + 2] = Math.max(0, Math.min(255, data[i + 2]));
        }
        
        ctx.putImageData(imageData, 0, 0);
        
        const enhancedImage = new Image();
        enhancedImage.onload = () => resolve(enhancedImage);
        enhancedImage.src = canvas.toDataURL();
    });
}

function findMatchingFood(className) {
    const lowerClassName = className.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    for (const [key, food] of Object.entries(foodNutritionDatabase)) {
        if (lowerClassName.includes(key)) {
            return food;
        }
    }

    for (const [key, food] of Object.entries(foodNutritionDatabase)) {
        const score = calculateSimilarity(lowerClassName, key);
        if (score > highestScore) {
            highestScore = score;
            bestMatch = food;
        }
        
        const localScore = calculateSimilarity(lowerClassName, food.name.toLowerCase());
        if (localScore > highestScore) {
            highestScore = localScore;
            bestMatch = food;
        }
        
        const keywordScore = calculateKeywordMatch(lowerClassName, food);
        if (keywordScore > highestScore) {
            highestScore = keywordScore;
            bestMatch = food;
        }
    }

    if (highestScore > 0.6) {
        return bestMatch;
    }

    return categorizeFoodByKeywords(lowerClassName);
}

function calculateSimilarity(str1, str2) {
    const normalize = (str) => str.replace(/[^a-z0-9]/gi, '').toLowerCase();
    const normStr1 = normalize(str1);
    const normStr2 = normalize(str2);
    
    const track = Array(normStr2.length + 1).fill(null).map(() =>
        Array(normStr1.length + 1).fill(null));
    
    for (let i = 0; i <= normStr1.length; i += 1) {
        track[0][i] = i;
    }
    for (let j = 0; j <= normStr2.length; j += 1) {
        track[j][0] = j;
    }

    for (let j = 1; j <= normStr2.length; j += 1) {
        for (let i = 1; i <= normStr1.length; i += 1) {
            const indicator = normStr1[i - 1] === normStr2[j - 1] ? 0 : 1;
            track[j][i] = Math.min(
                track[j][i - 1] + 1,
                track[j - 1][i] + 1,
                track[j - 1][i - 1] + indicator
            );
        }
    }

    const maxLength = Math.max(normStr1.length, normStr2.length);
    return 1 - (track[normStr2.length][normStr1.length] / maxLength);
}

function calculateKeywordMatch(className, food) {
    const keywords = {
        'fruit': ['apple', 'banana', 'orange', 'grape', 'melon', 'berry'],
        'tropical': ['mango', 'pineapple', 'coconut', 'papaya', 'durian'],
        'citrus': ['orange', 'lemon', 'lime', 'grapefruit'],
        'berry': ['strawberry', 'blueberry', 'raspberry', 'blackberry'],
        
        'vegetable': ['broccoli', 'carrot', 'tomato', 'spinach', 'cabbage'],
        'leafy': ['spinach', 'lettuce', 'kale', 'water spinach'],
        'root': ['carrot', 'potato', 'sweet potato', 'beetroot', 'radish'],
        'cruciferous': ['broccoli', 'cauliflower', 'cabbage', 'brussels'],
        
        'meat': ['chicken', 'beef', 'pork', 'lamb', 'goat'],
        'fish': ['salmon', 'tuna', 'cod', 'mackerel', 'carp'],
        'seafood': ['shrimp', 'crab', 'lobster', 'squid', 'octopus'],
        'poultry': ['chicken', 'duck', 'turkey', 'quail'],
        
        'grain': ['rice', 'wheat', 'corn', 'oat', 'barley'],
        'starch': ['potato', 'sweet potato', 'cassava', 'taro'],
        'pasta': ['pasta', 'noodle', 'spaghetti'],
        
        'indonesian': ['nasi', 'sate', 'rendang', 'soto', 'bakso'],
        'javanese': ['gado', 'tempe', 'tahu', 'lontong'],
        'sumatran': ['rendang', 'soto', 'pempek', 'tekwan'],
        'balinese': ['sate', 'lawar', 'babi', 'bebek']
    };
    
    let score = 0;
    
    for (const [category, items] of Object.entries(keywords)) {
        if (items.some(item => className.includes(item))) {
            if (food.category === category || 
                (category === 'fruit' && food.category === 'buah') ||
                (category === 'vegetable' && food.category === 'sayuran') ||
                (category === 'meat' && food.category === 'protein') ||
                (category === 'fish' && food.category === 'protein') ||
                (category === 'seafood' && food.category === 'protein') ||
                (category === 'poultry' && food.category === 'protein') ||
                (category === 'grain' && food.category === 'karbohidrat') ||
                (category === 'starch' && food.category === 'karbohidrat') ||
                (category === 'pasta' && food.category === 'karbohidrat') ||
                (category === 'indonesian' && food.category === 'indonesia') ||
                (category === 'javanese' && food.category === 'indonesia') ||
                (category === 'sumatran' && food.category === 'indonesia') ||
                (category === 'balinese' && food.category === 'indonesia')) {
                score += 0.8;
            }
        }
    }
    
    return score;
}

function categorizeFoodByKeywords(className) {
    const categories = {
        fruits: ['fruit', 'berry', 'apple', 'orange', 'banana', 'grape', 'melon'],
        vegetables: ['vegetable', 'salad', 'leaf', 'green', 'carrot', 'tomato'],
        proteins: ['meat', 'chicken', 'beef', 'fish', 'egg', 'pork', 'tofu'],
        grains: ['bread', 'rice', 'grain', 'wheat', 'cereal', 'pasta'],
        dairy: ['milk', 'cheese', 'yogurt', 'cream', 'butter'],
        snacks: ['cookie', 'cake', 'candy', 'chocolate', 'snack', 'chip'],
        beverages: ['drink', 'juice', 'tea', 'coffee', 'soda']
    };

    for (const [category, keywords] of Object.entries(categories)) {
        if (keywords.some(keyword => className.includes(keyword))) {
            switch(category) {
                case 'fruits': return foodNutritionDatabase["apple"];
                case 'vegetables': return foodNutritionDatabase["broccoli"];
                case 'proteins': return foodNutritionDatabase["chicken"];
                case 'grains': return foodNutritionDatabase["rice"];
                case 'dairy': return foodNutritionDatabase["milk"];
                case 'snacks': return foodNutritionDatabase["cookie"];
                case 'beverages': return foodNutritionDatabase["coffee"];
            }
        }
    }

    return {
        name: "Makanan Tidak Dikenal",
        calories: 100,
        protein: 5,
        carbs: 15,
        fat: 3,
        category: "lainnya"
    };
}

function isFoodRelated(className) {
    const foodKeywords = [
        'apple', 'banana', 'orange', 'fruit', 'berry', 'grape', 'melon',
        'mango', 'avocado', 'pear', 'peach', 'cherry', 'kiwi', 'pineapple',
        'coconut', 'papaya', 'fig', 'plum', 'apricot', 'date', 'persimmon',
        'guava', 'lychee', 'passion', 'dragon', 'starfruit', 'jackfruit',
        'breadfruit', 'soursop', 'custard', 'rambutan', 'mangosteen', 'durian',
        'longan', 'salak', 'sapodilla', 'duku', 'langsat', 'cempedak', 'bacang',
        'gandaria', 'kedondong', 'jambu', 'matoa', 'lemon', 'lime', 'grapefruit',
        
        'vegetable', 'broccoli', 'carrot', 'tomato', 'potato', 'spinach',
        'cabbage', 'onion', 'garlic', 'cucumber', 'pepper', 'mushroom', 'corn',
        'pea', 'asparagus', 'celery', 'lettuce', 'eggplant', 'zucchini', 'pumpkin',
        'sweet potato', 'beetroot', 'radish', 'artichoke', 'brussels', 'kale',
        'collard', 'okra', 'rhubarb', 'turnip', 'water spinach', 'cassava',
        'papaya leaf', 'long bean', 'winged bean', 'chayote', 'bitter melon',
        'taro', 'yam bean', 'morinda', 'katuk', 'melinjo', 'jicama',
        
        'chicken', 'beef', 'pork', 'fish', 'meat', 'egg', 'shrimp', 'crab',
        'lobster', 'oyster', 'mussel', 'clam', 'scallop', 'squid', 'octopus',
        'duck', 'turkey', 'lamb', 'goat', 'venison', 'rabbit', 'quail', 'goose',
        'carp', 'catfish', 'tilapia', 'milkfish', 'gourami', 'snakehead', 'eel',
        'frog', 'turtle',
        
        'rice', 'bread', 'pasta', 'noodle', 'oatmeal', 'quinoa', 'wheat',
        'barley', 'rye', 'millet', 'corn', 'potato', 'sweet potato', 'yam',
        'taro', 'cassava', 'sago',
        
        'pizza', 'burger', 'sandwich', 'soup', 'salad', 'cake', 'dessert',
        'coffee', 'tea', 'milk', 'cheese', 'yogurt', 'ice cream', 'chocolate',
        
        'nasi', 'sate', 'rendang', 'soto', 'bakso', 'gado', 'martabak',
        'pempek', 'ketoprak', 'batagor', 'siomay', 'lontong', 'pecel', 'ayam',
        'ikan', 'sambal', 'tempe', 'tahu', 'perkedel', 'opor', 'gulai', 'sayur',
        'karedok', 'rujak', 'ketupat', 'lepet', 'lumpia', 'pastel', 'risoles',
        'lemper', 'rawon', 'gudeg', 'tekwan', 'mie', 'laksa', 'pallubasa',
        'coto', 'konro', 'barobbo', 'kapurung', 'papeda'
    ];
    
    const lowerClassName = className.toLowerCase();
    return foodKeywords.some(keyword => lowerClassName.includes(keyword));
}

async function analyzeFoodImage() {
    if (isModelLoading) {
        showNotification('Model AI masih dimuat. Silakan tunggu sebentar...', 'warning');
        return;
    }

    if (!model) {
        showNotification('Model AI tidak tersedia. Silakan refresh halaman.', 'error');
        return;
    }

    const analyzeBtn = document.getElementById('analyze-btn');
    const originalText = analyzeBtn.innerHTML;
    analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menganalisis...';
    analyzeBtn.disabled = true;

    try {
        const imageElement = document.getElementById('preview-img');
        
        const enhancedImage = await enhanceImage(imageElement);
        
        const preprocessedTensor = preprocessImage(enhancedImage);
        
        const predictions = await model.classify(enhancedImage, 5);

        const foodPredictions = predictions
            .filter(prediction => isFoodRelated(prediction.className))
            .sort((a, b) => b.probability - a.probability)
            .slice(0, 5);

        displayDetectionResults(foodPredictions);
        
        preprocessedTensor.dispose();
        
    } catch (error) {
        console.error('Error analyzing food image:', error);
        showNotification('Gagal menganalisis gambar. Silakan coba lagi.', 'error');
    } finally {
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
    }
}

function displayDetectionResults(predictions) {
    const detectionResult = document.getElementById('detection-result');
    const foodItemsList = document.getElementById('food-items-list');
    
    foodItemsList.innerHTML = '';
    
    if (predictions.length === 0) {
        foodItemsList.innerHTML = '<p class="empty-message">Tidak ada makanan yang terdeteksi. Coba gambar yang berbeda.</p>';
        detectionResult.classList.remove('hidden');
        return;
    }
    
    const topPredictions = predictions.slice(0, 5);
    
    topPredictions.forEach((prediction, index) => {
        const foodItem = document.createElement('div');
        foodItem.className = 'food-item-card';
        foodItem.dataset.index = index;
        
        const matchedFood = findMatchingFood(prediction.className);
        
        let confidenceClass = '';
        if (prediction.probability > 0.8) confidenceClass = 'high-confidence';
        else if (prediction.probability > 0.6) confidenceClass = 'medium-confidence';
        else confidenceClass = 'low-confidence';
        
        foodItem.innerHTML = `
            <div class="food-item-name">${matchedFood.name}</div>
            <div class="food-item-confidence ${confidenceClass}">${(prediction.probability * 100).toFixed(1)}% cocok</div>
        `;
        
        foodItem.addEventListener('click', () => selectFoodItem(matchedFood, foodItem));
        foodItemsList.appendChild(foodItem);
    });
    
    detectionResult.classList.remove('hidden');
    
    if (topPredictions.length > 0) {
        const firstMatchedFood = findMatchingFood(topPredictions[0].className);
        const firstCard = foodItemsList.querySelector('.food-item-card');
        selectFoodItem(firstMatchedFood, firstCard);
    }
}

function selectFoodItem(food, cardElement) {
    document.querySelectorAll('.food-item-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    cardElement.classList.add('selected');
    
    displayNutritionResults(food);
    
    document.getElementById('add-to-history').classList.remove('hidden');
}

function addSelectedFoodToHistory() {
    if (!window.selectedFood) {
        showNotification('Silakan pilih makanan terlebih dahulu', 'warning');
        return;
    }
    
    const food = window.selectedFood;
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    foodHistory.push({
        ...food,
        id: Date.now(),
        time: timeString
    });
    
    dailyTotals.calories += food.calories;
    dailyTotals.protein += food.protein;
    dailyTotals.carbs += food.carbs;
    dailyTotals.fat += food.fat;
    
    localStorage.setItem('foodHistory', JSON.stringify(foodHistory));
    localStorage.setItem('dailyTotals', JSON.stringify(dailyTotals));
    
    updateFoodHistory();
    updateDailyTotals();
    
    removeImage();
    document.getElementById('detection-result').classList.add('hidden');
    document.getElementById('nutrition-result').classList.add('hidden');
    
    showNotification(`${food.name} berhasil ditambahkan ke riwayat`, 'success');
}

function updateFoodHistory() {
    const foodHistoryContainer = document.getElementById('food-history');
    
    if (foodHistory.length === 0) {
        foodHistoryContainer.innerHTML = `
            <div class="empty-message">
                <i class="fas fa-utensils"></i>
                <p>Belum ada makanan yang ditambahkan hari ini.</p>
            </div>
        `;
        return;
    }
    
    foodHistoryContainer.innerHTML = '';
    
    const sortedHistory = [...foodHistory].sort((a, b) => b.id - a.id);
    
    sortedHistory.forEach(food => {
        const foodItem = document.createElement('div');
        foodItem.className = 'food-history-item';
        foodItem.innerHTML = `
            <div class="food-info">
                <div class="food-name">${food.name}</div>
                <div class="food-time">${food.time}</div>
            </div>
            <div class="food-nutrition">
                <div class="nutrition-badge">
                    <i class="fas fa-fire"></i> ${food.calories} kkal
                </div>
                <div class="nutrition-badge">
                    <i class="fas fa-dumbbell"></i> ${food.protein}g
                </div>
                <div class="nutrition-badge">
                    <i class="fas fa-bread-slice"></i> ${food.carbs}g
                </div>
                <div class="nutrition-badge">
                    <i class="fas fa-oil-can"></i> ${food.fat}g
                </div>
            </div>
            <button class="remove-btn" data-id="${food.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        foodHistoryContainer.appendChild(foodItem);
    });
    
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const foodId = parseInt(this.dataset.id);
            removeFoodFromHistory(foodId);
        });
    });
}

function removeFoodFromHistory(foodId) {
    const foodIndex = foodHistory.findIndex(food => food.id === foodId);
    
    if (foodIndex !== -1) {
        const food = foodHistory[foodIndex];
        
        dailyTotals.calories -= food.calories;
        dailyTotals.protein -= food.protein;
        dailyTotals.carbs -= food.carbs;
        dailyTotals.fat -= food.fat;
        
        foodHistory.splice(foodIndex, 1);
        
        localStorage.setItem('foodHistory', JSON.stringify(foodHistory));
        localStorage.setItem('dailyTotals', JSON.stringify(dailyTotals));
        
        updateFoodHistory();
        updateDailyTotals();
        
        showNotification(`${food.name} dihapus dari riwayat`, 'info');
    }
}

function clearFoodHistory() {
    if (confirm('Apakah Anda yakin ingin menghapus semua riwayat makanan hari ini?')) {
        foodHistory = [];
        dailyTotals = {
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0
        };
        
        localStorage.setItem('foodHistory', JSON.stringify(foodHistory));
        localStorage.setItem('dailyTotals', JSON.stringify(dailyTotals));
        
        updateFoodHistory();
        updateDailyTotals();
        
        showNotification('Semua riwayat makanan telah dihapus', 'info');
    }
}

function updateDailyTotals() {
    document.getElementById('total-calories').textContent = dailyTotals.calories;
    document.getElementById('total-protein').textContent = `${dailyTotals.protein} g`;
    document.getElementById('total-carbs').textContent = `${dailyTotals.carbs} g`;
    document.getElementById('total-fat').textContent = `${dailyTotals.fat} g`;
    
    updateProgressBar();
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    if (type === 'error') icon = 'fa-times-circle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.add('fade-out');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.classList.add('fade-out');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}