export type DesignStyle =
  | "minimalist"
  | "bohemian"
  | "industrial"
  | "scandinavian"
  | "modern"
  | "traditional"
  | "eclectic"

export type SubscriptionTier = "free" | "premium"

export interface User {
  id: string
  email: string
  name: string
  subscriptionTier: SubscriptionTier
  preferredStyle?: DesignStyle
  createdAt: Date
}

export interface StyleQuizAnswer {
  questionId: number
  answer: string
}

export interface StyleQuizResult {
  primaryStyle: DesignStyle
  secondaryStyle?: DesignStyle
  confidence: number
}

export interface RoomType {
  id: string
  name: string
  icon: string
}

export interface DesignConsultation {
  id: string
  userId: string
  roomType: string
  roomDimensions?: {
    length: number
    width: number
    height: number
  }
  budget?: number
  stylePreferences: DesignStyle[]
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  productRecommendations?: ProductRecommendation[]
}

export interface ProductRecommendation {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  affiliateLink: string
  category: string
  sustainabilityScore?: number
  isSustainable?: boolean
}

export interface SavedDesign {
  id: string
  userId: string
  consultationId: string
  title: string
  roomType: string
  thumbnail: string
  products: ProductRecommendation[]
  notes?: string
  createdAt: Date
}
