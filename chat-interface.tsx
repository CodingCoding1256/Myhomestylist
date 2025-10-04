"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Send, ArrowLeft, Sparkles, ImageIcon } from "lucide-react"
import { ROOM_TYPES } from "@/lib/mock-data"
import { useAuth } from "@/contexts/auth-context"

interface ChatInterfaceProps {
  roomType: string
  onChangeRoom: () => void
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

function generateMockResponse(userMessage: string, roomType: string): string {
  const lowerMessage = userMessage.toLowerCase()

  // Greeting responses
  if (lowerMessage.match(/^(hi|hello|hey|greetings)/)) {
    return `Hello! I'm thrilled to help you design your ${roomType}. I can assist with furniture selection, color schemes, layouts, lighting, storage solutions, and much more. What would you like to focus on first?`
  }

  // Budget-related responses
  if (
    lowerMessage.includes("budget") ||
    lowerMessage.includes("price") ||
    lowerMessage.includes("cost") ||
    lowerMessage.includes("afford")
  ) {
    return `Great question about budget! For a ${roomType}, I'd recommend allocating your budget this way:\n\n💰 Budget Breakdown:\n- Furniture: 50-60% ($800-1200)\n- Lighting: 15-20% ($200-300)\n- Decor & Accessories: 20-25% ($300-400)\n- Textiles: 10-15% ($150-250)\n\nI can help you find pieces in any price range. What's your total budget, and which items are most important to you?`
  }

  // Color-related responses
  if (lowerMessage.includes("color") || lowerMessage.includes("palette") || lowerMessage.includes("paint")) {
    return `Perfect! Let's talk colors for your ${roomType}. Based on current trends and timeless appeal, I recommend:\n\n🎨 Color Palette:\n- Base: Warm whites or soft grays (#F7F6F2)\n- Accent: Sage green or dusty blue (#A8DADC)\n- Contrast: Charcoal or navy (#1D3557)\n\nThis creates a calming, sophisticated atmosphere. Would you prefer warmer or cooler tones?`
  }

  // Space/dimensions responses
  if (
    lowerMessage.includes("small") ||
    lowerMessage.includes("space") ||
    lowerMessage.includes("dimension") ||
    lowerMessage.includes("tiny") ||
    lowerMessage.includes("compact")
  ) {
    return `Small spaces can be incredibly stylish! Here are my top tips for your ${roomType}:\n\n📏 Space-Saving Solutions:\n- Use multi-functional furniture (storage ottomans, sofa beds)\n- Mount shelves vertically to maximize wall space\n- Choose furniture with exposed legs (creates airiness)\n- Use mirrors to visually expand the room\n- Stick to a light color palette\n\nWhat are the exact dimensions of your space?`
  }

  // Furniture recommendations
  if (
    lowerMessage.includes("furniture") ||
    lowerMessage.includes("sofa") ||
    lowerMessage.includes("couch") ||
    lowerMessage.includes("chair") ||
    lowerMessage.includes("table") ||
    lowerMessage.includes("desk")
  ) {
    return `Let me recommend some furniture pieces for your ${roomType}:\n\n🛋️ Key Furniture Pieces:\n- Statement piece: A quality sofa or bed (invest here!)\n- Functional storage: Bookshelf or dresser\n- Accent seating: Comfortable chair or ottoman\n- Surface space: Coffee table or side tables\n- Lighting: Floor lamp and table lamp\n\nFor your ${roomType}, I'd prioritize comfort and functionality. What's your style preference - modern, traditional, or eclectic?`
  }

  // Lighting questions
  if (
    lowerMessage.includes("light") ||
    lowerMessage.includes("lamp") ||
    lowerMessage.includes("bright") ||
    lowerMessage.includes("dark") ||
    lowerMessage.includes("illuminate")
  ) {
    return `Lighting is crucial for your ${roomType}! Here's my layered lighting approach:\n\n💡 Lighting Strategy:\n- Ambient: Overhead fixture or recessed lights (main illumination)\n- Task: Desk lamp, reading light, or pendant (focused work areas)\n- Accent: Floor lamp, wall sconces (mood and ambiance)\n- Natural: Maximize windows with sheer curtains\n\nAim for 3 light sources per room. What activities happen most in this space?`
  }

  // Layout and arrangement
  if (
    lowerMessage.includes("layout") ||
    lowerMessage.includes("arrange") ||
    lowerMessage.includes("placement") ||
    lowerMessage.includes("organize") ||
    lowerMessage.includes("flow")
  ) {
    return `Great question about layout! For your ${roomType}, consider these principles:\n\n📐 Layout Tips:\n- Create conversation zones (furniture facing each other)\n- Leave 30-36" for walkways\n- Anchor spaces with area rugs\n- Balance visual weight across the room\n- Consider the room's focal point (fireplace, window, TV)\n\nCould you describe your room's shape and where the doors/windows are located?`
  }

  // Style-related responses
  if (
    lowerMessage.includes("modern") ||
    lowerMessage.includes("minimalist") ||
    lowerMessage.includes("style") ||
    lowerMessage.includes("aesthetic") ||
    lowerMessage.includes("look")
  ) {
    return `Excellent choice! Modern minimalist style is perfect for a ${roomType}. Here's what I recommend:\n\n✨ Key Elements:\n- Clean lines and simple forms\n- Neutral color palette with one accent color\n- Natural materials (wood, linen, cotton)\n- Minimal decorative items (quality over quantity)\n- Plenty of natural light\n\n🛋️ Recommended Pieces:\n- Low-profile sofa in neutral fabric\n- Sleek coffee table with storage\n- Modern arc floor lamp\n- Abstract art piece as focal point\n\nWould you like specific product recommendations?`
  }

  // Sustainable/eco responses
  if (
    lowerMessage.includes("sustainable") ||
    lowerMessage.includes("eco") ||
    lowerMessage.includes("green") ||
    lowerMessage.includes("environment")
  ) {
    return `I love that you're thinking sustainably! Here are eco-friendly options for your ${roomType}:\n\n🌱 Sustainable Choices:\n- FSC-certified wood furniture\n- Organic cotton or linen textiles\n- Vintage or upcycled pieces\n- Low-VOC paints\n- LED lighting\n- Natural fiber rugs (jute, sisal)\n\nMany of my recommendations include sustainability badges. What specific items are you looking for?`
  }

  // Storage solutions
  if (
    lowerMessage.includes("storage") ||
    lowerMessage.includes("organize") ||
    lowerMessage.includes("clutter") ||
    lowerMessage.includes("closet")
  ) {
    return `Storage is essential! Here are smart solutions for your ${roomType}:\n\n📦 Storage Ideas:\n- Built-in shelving (maximizes vertical space)\n- Ottoman with hidden storage\n- Floating shelves (stylish and functional)\n- Under-bed storage containers\n- Multi-functional furniture pieces\n- Decorative baskets and bins\n\nWhat items do you need to store? I can suggest specific solutions!`
  }

  // Texture and materials
  if (
    lowerMessage.includes("texture") ||
    lowerMessage.includes("material") ||
    lowerMessage.includes("fabric") ||
    lowerMessage.includes("wood") ||
    lowerMessage.includes("metal")
  ) {
    return `Texture adds depth and interest! For your ${roomType}, I recommend mixing:\n\n🎨 Texture Combinations:\n- Soft: Linen curtains, velvet pillows, wool throws\n- Hard: Wood furniture, metal accents, ceramic vases\n- Natural: Jute rug, rattan baskets, stone accessories\n\nAim for 3-4 different textures to create visual richness without overwhelming the space. What's your preferred material aesthetic?`
  }

  // Window treatments
  if (
    lowerMessage.includes("curtain") ||
    lowerMessage.includes("blind") ||
    lowerMessage.includes("window") ||
    lowerMessage.includes("shade")
  ) {
    return `Window treatments can transform your ${roomType}! Here are my recommendations:\n\n🪟 Window Options:\n- Sheer curtains: Soft light, privacy during day\n- Blackout curtains: Complete darkness, energy efficient\n- Roman shades: Clean, tailored look\n- Wooden blinds: Classic, adjustable light control\n\nPro tip: Hang curtains high and wide to make windows appear larger. What's your priority - light control or aesthetics?`
  }

  // Flooring questions
  if (
    lowerMessage.includes("floor") ||
    lowerMessage.includes("rug") ||
    lowerMessage.includes("carpet") ||
    lowerMessage.includes("hardwood")
  ) {
    return `Flooring sets the foundation! For your ${roomType}, consider:\n\n🏠 Flooring Options:\n- Area rugs: Define zones, add warmth and texture\n- Hardwood: Timeless, durable, increases home value\n- Laminate: Budget-friendly, easy maintenance\n- Tile: Great for high-traffic areas\n\nRug sizing tip: In living rooms, all furniture legs should fit on the rug. What's your current flooring situation?`
  }

  // Wall decor and art
  if (
    lowerMessage.includes("wall") ||
    lowerMessage.includes("art") ||
    lowerMessage.includes("picture") ||
    lowerMessage.includes("decor") ||
    lowerMessage.includes("hang")
  ) {
    return `Wall decor brings personality to your ${roomType}! Here's my approach:\n\n🖼️ Wall Styling:\n- Gallery wall: Mix frames and art sizes (keep 2-3" spacing)\n- Statement piece: One large artwork as focal point\n- Shelving: Display books, plants, and objects\n- Mirrors: Reflect light and expand space\n- Wallpaper: Accent wall for bold pattern\n\nHang art at eye level (57-60" from floor to center). What's your style - bold and eclectic or minimal and curated?`
  }

  // Plants and greenery
  if (
    lowerMessage.includes("plant") ||
    lowerMessage.includes("green") ||
    lowerMessage.includes("indoor") ||
    lowerMessage.includes("nature")
  ) {
    return `Plants are perfect for your ${roomType}! They purify air and add life:\n\n🌿 Plant Recommendations:\n- Low light: Pothos, snake plant, ZZ plant\n- Bright light: Fiddle leaf fig, monstera, rubber plant\n- Small spaces: Succulents, air plants, herbs\n- Statement: Large floor plant in decorative pot\n\nStart with 2-3 plants and group them at varying heights. Do you have a green thumb or prefer low-maintenance options?`
  }

  // Renovation and DIY
  if (
    lowerMessage.includes("renovate") ||
    lowerMessage.includes("diy") ||
    lowerMessage.includes("project") ||
    lowerMessage.includes("update") ||
    lowerMessage.includes("refresh")
  ) {
    return `Exciting! A refresh can transform your ${roomType}. Here are high-impact, budget-friendly updates:\n\n🔨 DIY Projects:\n- Paint an accent wall (biggest impact, low cost)\n- Update hardware (cabinet pulls, door handles)\n- Install floating shelves\n- Reupholster furniture or add slipcovers\n- Create a gallery wall\n- Add peel-and-stick wallpaper\n\nWhat's your skill level and available budget for this project?`
  }

  // Trends and inspiration
  if (
    lowerMessage.includes("trend") ||
    lowerMessage.includes("popular") ||
    lowerMessage.includes("inspiration") ||
    lowerMessage.includes("idea")
  ) {
    return `Current trends for ${roomType}s are exciting! Here's what's popular:\n\n✨ 2025 Trends:\n- Warm minimalism (cozy + clean)\n- Earthy color palettes (terracotta, sage, cream)\n- Curved furniture (softer, organic shapes)\n- Sustainable materials (reclaimed wood, natural fibers)\n- Maximalist accents (bold art, patterned textiles)\n- Biophilic design (bringing nature indoors)\n\nRemember: Choose trends that resonate with YOUR style. What catches your eye?`
  }

  // Specific room challenges
  if (
    lowerMessage.includes("problem") ||
    lowerMessage.includes("challenge") ||
    lowerMessage.includes("issue") ||
    lowerMessage.includes("help") ||
    lowerMessage.includes("fix")
  ) {
    return `I'm here to solve design challenges! Common ${roomType} issues and solutions:\n\n🔧 Problem-Solving:\n- Too dark: Add mirrors, light colors, multiple light sources\n- Feels cramped: Remove excess furniture, use vertical storage\n- Lacks personality: Add art, textiles, personal collections\n- Poor layout: Create zones, consider traffic flow\n- Outdated: Update lighting, paint, and textiles first\n\nWhat specific challenge are you facing? I'll provide targeted solutions!`
  }

  // Thank you responses
  if (lowerMessage.includes("thank") || lowerMessage.includes("thanks") || lowerMessage.includes("appreciate")) {
    return `You're very welcome! I'm here to help make your ${roomType} beautiful and functional. Feel free to ask me anything else - whether it's about specific products, styling tips, or design dilemmas. What else can I help you with?`
  }

  // Default comprehensive response
  return `That's a great question about your ${roomType}! I'd love to help you create the perfect space. I can assist with:\n\n💡 Design Services:\n- Furniture selection and placement\n- Color schemes and paint recommendations\n- Lighting design (ambient, task, accent)\n- Storage and organization solutions\n- Textile and material selection\n- Art and decor styling\n- Budget planning and shopping lists\n- Space planning and layouts\n\nWhat aspect of your ${roomType} would you like to focus on? The more details you share about your space, style preferences, and budget, the better I can help!`
}

export function ChatInterface({ roomType, onChangeRoom }: ChatInterfaceProps) {
  const { user } = useAuth()
  const room = ROOM_TYPES.find((r) => r.id === roomType)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! I'm your AI interior design assistant. I'm excited to help you redesign your ${room?.name.toLowerCase()}! Tell me about your space - what are its dimensions? What's your budget? What style are you going for? Feel free to describe your vision or ask me anything!`,
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 800))

    const aiResponse = generateMockResponse(input, room?.name || roomType)
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: aiResponse,
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsLoading(false)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onChangeRoom} className="shrink-0">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
              {room?.icon} {room?.name}
            </h2>
            <p className="text-sm text-muted-foreground">AI Design Consultation</p>
          </div>
        </div>

        <Button variant="outline" size="sm" className="bg-transparent">
          <ImageIcon className="h-4 w-4 mr-2" />
          Upload Photo
        </Button>
      </div>

      {/* Messages */}
      <Card className="flex-1 border-border overflow-hidden flex flex-col">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                  message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-xs font-medium">AI Stylist</span>
                  </div>
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-lg px-4 py-3 bg-muted">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  <span className="text-sm text-muted-foreground">AI Stylist is thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </CardContent>
      </Card>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your space, ask questions, or request recommendations..."
          className="min-h-[60px] max-h-[120px] resize-none bg-card"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSubmit(e)
            }
          }}
        />
        <Button
          type="submit"
          disabled={!input.trim() || isLoading}
          size="icon"
          className="h-[60px] w-[60px] shrink-0 bg-cta text-cta-foreground hover:bg-cta/90"
        >
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </div>
  )
}
