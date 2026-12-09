export const theatreArtwork = [
  {
    name: "Joy Theatre",
    tags: ["Dark", "Stars", "Neon"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1777372400887-DSC_0966.JPG",
    color: "#712487",
  },
  {
    name: "Royal Theatre",
    tags: ["Nature", "Lush", "Boho"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1774414279320-1000177805.webp",
    color: "#36796E",
  },
  {
    name: "Amora Theatre",
    tags: ["Rustic", "Flowers", "Outdoor"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1760769573708-1000416683.jpg",
    color: "#B44972",
  },
  {
    name: "Iris Theatre",
    tags: ["1920s", "Art Deco", "Elegant"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1793899597255-WhatsApp%20Image%202025-11-29%20at%209.54.42%20AM.jpeg",
    color: "#997036",
  },
  {
    name: "Galaxy Theatre",
    tags: ["Beach", "Bright", "Relaxed"],
    img: "https://res.cloudinary.com/dklpvbfc/image/upload/v1792401516/carnival/theatres/1727807868995-whatsapp-image-2024-07-14-at-14-27-54-1-17924015155709876.jpg",
    color: "#386B90",
  },
  {
    name: "Bloom Theatre",
    tags: ["Fantasy", "Whimsical", "Grand"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1760770113682-1000416699.jpg",
    color: "#A83B65",
  },
  {
    name: "Couple Cove Theatre",
    tags: ["Dark", "Dramatic", "Elegant"],
    img: "https://res.cloudinary.com/dklpvbfc/image/upload/v1792401515/carnival/theatres/1727168553419-preview-1-1792401512995448.jpg",
    color: "#B33C59",
  },
  {
    name: "Lilac Theatre",
    tags: ["Colorful", "Fun", "Whimsical"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1760768949493-1000416676.jpg",
    color: "#9976AD",
  },
  {
    name: "Radiant Theatre",
    tags: ["Rustic", "Cozy", "Warm"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1760770393852-1000416707.png",
    color: "#995B3D",
  },
  {
    name: "Lyra",
    tags: ["Glamorous", "Classic", "Red Carpet"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1760768920302-1000416675.jpg",
    color: "#5559A1",
  },
  {
    name: "Carnival Den",
    tags: ["Carnival", "Fun", "Colorful"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1765449525498-WhatsApp%20Image%202025-12-10%20at%205.56.04%20PM.jpeg",
    color: "#A37C36",
  },
  {
    name: "Vibe Theatre",
    tags: ["Vibrant", "Energetic", "Trendy"],
    img: "https://api.carnivalcastle.com/uploads/theatreImg/1793785557844-1000677418.jpg",
    color: "#793A9B",
  },
];

export const getTheatreArtwork = (name) =>
  theatreArtwork.find((item) => item.name === name);
