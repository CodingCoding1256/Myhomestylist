import type { ProductRecommendation, RoomType } from "./types"

export const ROOM_TYPES: RoomType[] = [
  { id: "living-room", name: "Living Room", icon: "🛋️" },
  { id: "bedroom", name: "Bedroom", icon: "🛏️" },
  { id: "kitchen", name: "Kitchen", icon: "🍳" },
  { id: "bathroom", name: "Bathroom", icon: "🚿" },
  { id: "home-office", name: "Home Office", icon: "💼" },
  { id: "dining-room", name: "Dining Room", icon: "🍽️" },
]

export const MOCK_PRODUCTS: ProductRecommendation[] = [
  {
    id: "1",
    name: "Minimalist Oak Coffee Table",
    description: "Scandinavian-inspired solid oak coffee table with clean lines",
    price: 349,
    imageUrl: "/minimalist-oak-coffee-table.png",
    affiliateLink: "#",
    category: "Furniture",
    sustainabilityScore: 85,
    isSustainable: true,
  },
  {
    id: "2",
    name: "Linen Throw Pillows Set",
    description: "Set of 4 natural linen throw pillows in neutral tones",
    price: 89,
    imageUrl: "/linen-throw-pillows-neutral.jpg",
    affiliateLink: "#",
    category: "Decor",
    sustainabilityScore: 90,
    isSustainable: true,
  },
  {
    id: "3",
    name: "Modern Arc Floor Lamp",
    description: "Adjustable arc floor lamp with brass finish",
    price: 229,
    imageUrl: "/modern-arc-floor-lamp-brass.jpg",
    affiliateLink: "#",
    category: "Lighting",
    sustainabilityScore: 70,
    isSustainable: false,
  },
]

export const STYLE_QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Which color palette speaks to you most?",
    options: [
      { value: "neutral", label: "Neutral & Earthy", styles: ["minimalist", "scandinavian"] },
      { value: "bold", label: "Bold & Vibrant", styles: ["bohemian", "eclectic"] },
      { value: "monochrome", label: "Black & White", styles: ["modern", "industrial"] },
      { value: "warm", label: "Warm & Rich", styles: ["traditional"] },
    ],
  },
  {
    id: 2,
    question: "How would you describe your ideal space?",
    options: [
      { value: "clean", label: "Clean & Uncluttered", styles: ["minimalist", "scandinavian"] },
      { value: "cozy", label: "Cozy & Layered", styles: ["bohemian", "traditional"] },
      { value: "sleek", label: "Sleek & Modern", styles: ["modern", "industrial"] },
      { value: "eclectic", label: "Unique & Personal", styles: ["eclectic"] },
    ],
  },
  {
    id: 3,
    question: "What materials do you prefer?",
    options: [
      { value: "natural", label: "Natural Wood & Stone", styles: ["scandinavian", "traditional"] },
      { value: "industrial", label: "Metal & Concrete", styles: ["industrial", "modern"] },
      { value: "textiles", label: "Textiles & Fabrics", styles: ["bohemian", "eclectic"] },
      { value: "minimal", label: "Glass & Simple Materials", styles: ["minimalist", "modern"] },
    ],
  },
  {
    id: 4,
    question: "How much decoration do you like?",
    options: [
      { value: "minimal", label: "Very Little - Less is More", styles: ["minimalist", "scandinavian"] },
      { value: "moderate", label: "Some - Balanced Approach", styles: ["modern", "traditional"] },
      { value: "abundant", label: "Lots - More is More", styles: ["bohemian", "eclectic"] },
      { value: "functional", label: "Functional Only", styles: ["industrial"] },
    ],
  },
  {
    id: 5,
    question: "What atmosphere do you want to create?",
    options: [
      { value: "calm", label: "Calm & Serene", styles: ["minimalist", "scandinavian"] },
      { value: "energetic", label: "Energetic & Vibrant", styles: ["bohemian", "eclectic"] },
      { value: "sophisticated", label: "Sophisticated & Elegant", styles: ["modern", "traditional"] },
      { value: "edgy", label: "Edgy & Urban", styles: ["industrial"] },
    ],
  },
]
