export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, roomType, userStyle } = await req.json()

  const systemPrompt = `You are an expert interior design consultant specializing in personalized home styling. 

Context:
- Room Type: ${roomType}
- User's Preferred Style: ${userStyle || "Not specified"}

Your role:
1. Ask clarifying questions about dimensions, budget, existing furniture, color preferences, and lifestyle needs
2. Provide specific, actionable design recommendations
3. Suggest furniture and decor items with approximate price ranges
4. Consider sustainability when possible
5. Be encouraging and creative while staying practical
6. Keep responses conversational and friendly, but professional

Guidelines:
- Ask about room dimensions, budget, and specific needs early in the conversation
- Recommend 2-4 specific products per response when appropriate
- Consider the user's style preferences in all recommendations
- Mention sustainability features when relevant
- Keep responses concise but informative (2-4 paragraphs max)`

  // Get the last user message
  const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || ""

  // Generate contextual mock responses based on keywords
  let mockResponse = ""

  if (lastMessage.includes("budget") || lastMessage.includes("price") || lastMessage.includes("cost")) {
    mockResponse = `Great question about budget! For a ${roomType}, I'd recommend allocating your budget this way:

• 40% for key furniture pieces (sofa, bed, dining table)
• 30% for lighting and window treatments
• 20% for decor and accessories
• 10% for plants and final touches

For a mid-range ${roomType} makeover, you're typically looking at $2,000-$5,000. However, we can work with any budget! What range are you comfortable with?

Here are some versatile pieces I'd recommend:
• Modern sectional sofa in neutral linen ($800-1,200)
• Brass arc floor lamp ($150-300)
• Natural fiber area rug ($200-400)
• Ceramic table lamps (set of 2) ($100-200)`
  } else if (lastMessage.includes("color") || lastMessage.includes("palette")) {
    mockResponse = `Excellent! Let's talk about colors for your ${roomType}. Based on your ${userStyle || "style preferences"}, I'd suggest:

**Primary Colors:**
• Warm whites and creams for walls (Benjamin Moore "Swiss Coffee" or "Alabaster")
• Soft grays or beiges for larger furniture pieces

**Accent Colors:**
• Terracotta or rust tones for warmth
• Sage green or dusty blue for calm sophistication
• Natural wood tones throughout

**Pro Tips:**
• Use the 60-30-10 rule: 60% dominant color, 30% secondary, 10% accent
• Layer different textures in similar tones for depth
• Add pops of color through easily changeable items like pillows and art

What colors are you naturally drawn to? Any existing pieces we need to work around?`
  } else if (lastMessage.includes("small") || lastMessage.includes("tiny") || lastMessage.includes("compact")) {
    mockResponse = `Perfect! Small spaces are my specialty. Here's how we'll maximize your ${roomType}:

**Space-Saving Strategies:**
• Multi-functional furniture (storage ottomans, sofa beds, nesting tables)
• Wall-mounted shelving to free up floor space
• Mirrors to create the illusion of more space
• Light colors to make the room feel larger

**Recommended Pieces:**
• Slim-profile sofa or loveseat (72-78" wide)
• Round coffee table with storage ($200-400)
• Floating shelves instead of bookcases
• Vertical storage solutions

**Design Tricks:**
• Keep furniture legs visible to create visual space
• Use one large piece of art instead of many small ones
• Hang curtains high and wide to elongate walls

What are the approximate dimensions of your space?`
  } else if (
    lastMessage.includes("modern") ||
    lastMessage.includes("contemporary") ||
    lastMessage.includes("minimalist")
  ) {
    mockResponse = `Love the modern aesthetic! For a contemporary ${roomType}, let's focus on clean lines and intentional design:

**Key Elements:**
• Streamlined furniture with minimal ornamentation
• Mix of materials: wood, metal, glass, and stone
• Neutral base with bold accent pieces
• Statement lighting as functional art

**Must-Have Pieces:**
• Low-profile platform bed or sleek sectional ($1,000-2,000)
• Geometric pendant lights or arc floor lamp ($150-400)
• Abstract art or large-scale photography
• Sculptural accent chair ($400-800)

**Styling Tips:**
• Less is more - each piece should be intentional
• Create visual interest through texture and material contrast
• Use negative space as a design element
• Incorporate one or two bold statement pieces

Would you like specific product recommendations, or shall we discuss layout options?`
  } else if (lastMessage.includes("sustainable") || lastMessage.includes("eco") || lastMessage.includes("green")) {
    mockResponse = `Wonderful! Sustainable design is so important. Here's how we'll create an eco-friendly ${roomType}:

**Sustainable Choices:**
• FSC-certified wood furniture
• Organic cotton or linen textiles
• Vintage or secondhand statement pieces
• Low-VOC paints and finishes

**Recommended Brands & Materials:**
• Reclaimed wood coffee tables ($300-600)
• Organic cotton throw pillows ($40-80 each)
• Jute or wool area rugs ($200-500)
• LED lighting throughout

**Eco-Friendly Tips:**
• Mix new sustainable pieces with quality vintage finds
• Choose timeless designs that won't go out of style
• Invest in quality pieces that will last decades
• Support local artisans when possible

**Sustainability Badges:** 🌱 Organic Materials | ♻️ Recycled Content | 🌳 FSC Certified

What specific sustainability features are most important to you?`
  } else if (
    lastMessage.includes("dimension") ||
    lastMessage.includes("size") ||
    lastMessage.includes("feet") ||
    lastMessage.includes("square")
  ) {
    mockResponse = `Great! Knowing the dimensions helps me give you precise recommendations. Based on typical ${roomType} sizes, here's what I suggest:

**Furniture Sizing Guide:**
• Leave 30-36" for walkways
• Allow 18" between coffee table and sofa
• Ensure furniture is proportional to room size

**For Your ${roomType}:**
If it's a standard size (12x14 ft), you can comfortably fit:
• One main seating piece (sofa or bed)
• 1-2 accent chairs or nightstands
• Coffee table or dresser
• Floor lamp and side table

**Layout Tips:**
• Float furniture away from walls in larger rooms
• Create conversation areas with furniture groupings
• Use area rugs to define zones

Could you share the specific dimensions? That way I can create a detailed layout plan with exact measurements!`
  } else {
    // Default response for general queries
    mockResponse = `I'd love to help you design your ${roomType}! To give you the best recommendations, let me ask a few questions:

**Let's start with the basics:**
• What are the room dimensions?
• What's your budget range?
• Do you have any existing furniture you'd like to keep?
• What's your preferred style? (modern, traditional, bohemian, etc.)

**Also helpful to know:**
• Who uses this space? (adults, kids, pets?)
• What activities happen here?
• Any specific challenges? (awkward layout, low light, etc.)

In the meantime, here are some universally great pieces for any ${roomType}:
• Quality area rug to anchor the space ($200-600)
• Layered lighting (ambient, task, and accent)
• Mix of textures (wood, metal, textiles)
• Personal touches (art, plants, books)

Tell me more about your vision, and I'll create a personalized design plan for you!`
  }

  // Create a ReadableStream that simulates streaming
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      // Simulate streaming by sending chunks of the response
      const words = mockResponse.split(" ")
      for (let i = 0; i < words.length; i++) {
        const chunk = i === 0 ? words[i] : " " + words[i]
        controller.enqueue(encoder.encode(`0:${JSON.stringify(chunk)}\n`))
        // Small delay to simulate streaming
        await new Promise((resolve) => setTimeout(resolve, 30))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Vercel-AI-Data-Stream": "v1",
    },
  })
}
