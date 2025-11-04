const images = import.meta.glob("../photo/*.{png,jpg,jpeg}", { eager: true, as: "url" });

const imageMap = {};
for (const path in images) {
  const fileName = path.split("/").pop(); 
  imageMap[fileName] = images[path];     
}


const dataStore = [
  { id: 1, price: 200, img: imageMap["lamp1.png"], name: "Lamp Olivia", category: "Lamps" },
  { id: 2, price: 200, img: imageMap["lamp2.png"], name: "Lamp Anna", category: "Lamps" },
  { id: 3, price: 200, img: imageMap["lamp3.png"], name: "Lamp Inga", category: "Lamps" },
  { id: 4, price: 200, img: imageMap["lamp4.png"], name: "Lamp Alissia", category: "Lamps" },
  { id: 5, price: 200, img: imageMap["lamp5.png"], name: "Lamp Tina", category: "Lamps" },
  { id: 6, price: 200, img: imageMap["lamp6.png"], name: "Lamp Rita", category: "Lamps" },
  { id: 7, price: 200, img: imageMap["lamp7.png"], name: "Lamp Maya", category: "Lamps" },

  { id: 8, price: 280, img: imageMap["picture1.png"], name: "Tuscany", category: "Painting" },
  { id: 9, price: 280, img: imageMap["picture2.png"], name: "Love actually", category: "Painting" },
  { id: 10, price: 280, img: imageMap["picture3.png"], name: "Autumn in Tuscany", category: "Painting" },
  { id: 11, price: 280, img: imageMap["picture4.png"], name: "Lady in a hat", category: "Painting" },
  { id: 12, price: 280, img: imageMap["picture5.png"], name: "Villa in Tuscany", category: "Painting" },
  { id: 13, price: 280, img: imageMap["picture6.png"], name: "Loneliness", category: "Painting" },
  { id: 14, price: 280, img: imageMap["picture7.png"], name: "Lady", category: "Painting" },

  { id: 15, price: 150, img: imageMap["toy1.png"], name: "Bear", category: "Interior Toys" },
  { id: 16, price: 150, img: imageMap["toy2.png"], name: "Fox", category: "Interior Toys" },
  { id: 17, price: 150, img: imageMap["toy3.png"], name: "Deer", category: "Interior Toys" },
  { id: 18, price: 150, img: imageMap["toy4.png"], name: "Bird", category: "Interior Toys" },
  { id: 19, price: 150, img: imageMap["toy5.png"], name: "Hare", category: "Interior Toys" },
  { id: 20, price: 150, img: imageMap["toy6.png"], name: "Hare-Girl", category: "Interior Toys" },

  { id: 21, price: 180, img: imageMap["vase1.png"], name: "Vase Ilona", category: "Vases" },
  { id: 22, price: 180, img: imageMap["vase2.png"], name: "Vase Demetra", category: "Vases" },
  { id: 23, price: 180, img: imageMap["vase3.png"], name: "Vase Arina", category: "Vases" },
  { id: 24, price: 180, img: imageMap["vase4.png"], name: "Vase Persefona", category: "Vases" },
  { id: 25, price: 180, img: imageMap["vase5.png"], name: "Vase Lidia", category: "Vases" },
  { id: 26, price: 180, img: imageMap["vase6.png"], name: "Vase Mira", category: "Vases" },
  { id: 27, price: 180, img: imageMap["vase7.png"], name: "Vase Daria", category: "Vases" },
];

export default dataStore;
