import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Leaf } from "lucide-react"
import type { ProductRecommendation } from "@/lib/types"

interface ProductCardProps {
  product: ProductRecommendation
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="border-border overflow-hidden">
      <div className="relative h-48 bg-muted">
        <img src={product.imageUrl || "/placeholder.svg"} alt={product.name} className="object-cover w-full h-full" />
        {product.isSustainable && (
          <div className="absolute top-2 right-2 bg-secondary/90 backdrop-blur-sm text-secondary-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Leaf className="h-3 w-3" />
            Eco-Friendly
          </div>
        )}
      </div>
      <CardContent className="p-4 space-y-3">
        <div>
          <h4 className="font-semibold text-card-foreground">{product.name}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-foreground">${product.price}</span>
          <Button asChild size="sm" variant="outline" className="bg-transparent">
            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
              View
              <ExternalLink className="h-3 w-3 ml-1" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
