export interface MusicRecommendation {
  id: string;
  year: string;
  title: string;
  artist: string;
  releaseYear: string;
  genre: string;
  note: string;
  coverUrl: string;
  coverAlt: string;
  listenUrl?: string;
}

export const MUSIC_RECOMMENDATIONS: MusicRecommendation[] = [
 {
  id: "arey-logo-tumhara-kya",
  year: "2022",
  releaseYear: "1998",
  title: "Arey Logo Tumhara Kya",
  artist: "Abida Parveen",
  genre: "Sufi · Folk",
  note: " Profound Sufi devotion channeled through extraordinary vocal mastery—timeless verse and soul-stirring resonance that leave an indelible mark.",
  coverUrl:
    "https://i.ytimg.com/vi/FZjo2vXyh4w/maxresdefault.jpg",
  coverAlt: "Arey Logo Tumhara Kya performed by Abida Parveen",
},

{
  id: "This Is Me Trying",
  year: "2026",
  title: "this is me trying",
  artist: "Taylor Swift",
  releaseYear: "2020",
  genre: "Dream Pop · Indie Folk",
  note: "Quietly devastating and deeply honest, this is me trying captures the understated resilience of simply showing up when the weight of everything feels overwhelming.",
  coverUrl:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe2zv96exiS9nEikaa_LRsBpEbvt5fpNtWqa-TV3QtqSDLnTNKU9-c9sRF&s=10",
  coverAlt: "this is me trying by Taylor Swift",
},
{
  id: "dekh-le-shakl-meri",
  year: "2026",
  title: "Dekh Le Shakl Meri Kiska Aaina Hoon Main",
  artist: "Kalam: Bedam Shah Warsi · Qawwali",
  releaseYear: "Classical Kalam",
  genre: "Sufi · Qawwali",
  note: "A haunting meditation on fanaa and reflection—where the self becomes a mirror and disappears into the Beloved.",
  coverUrl:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7W8zgUCCDcXOcbh5sfCLn8uokp5kBm29a32LFVqm7vNUfezw92Z1n7CWl&s=10",
  coverAlt: "Dekh Le Shakl Meri Kiska Aaina Hoon Main Sufi qawwali",
},

{
  id: "safar-bayaan",
  year: "2026",
  title: "Safar",
  artist: "Bayaan",
  releaseYear: "2022",
  genre: "Urdu Alternative · Rock",
  note: "Atmospheric, reflective, and grounded—captures the quiet inner shifts of moving forward through changing seasons.",
  coverUrl:
    "https://i.scdn.co/image/ab67616d0000b273dace28f8bd8585a21fc58088",
  coverAlt: "Safar by Bayaan",
},
{
  id: "hall-of-fame-the-script",
  year: "2026",
  title: "Hall of Fame",
  artist: "The Script feat. william",
  releaseYear: "2012",
  genre: "Pop Rock · Anthem",
  note: "A closing anthem about standing your ground, putting in the work day after day, and leaving a mark that outlasts doubt.",
  coverUrl:
    "https://i.scdn.co/image/ab67616d0000b2732e3049fef96abebf336b7366",
  coverAlt: "Hall of Fame by The Script feat. will.i.am",
}
];

