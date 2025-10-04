import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { SavedDesign } from "@/lib/types"
import { Calendar, ExternalLink } from "lucide-react"

interface SavedDesignCardProps {
  design: SavedDesign
}

export function SavedDesignCard({ design }: SavedDesignCardProps) {
  const formattedDate = new Date(design.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <Card className="border-border overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-muted overflow-hidden">
        <img
          src={design.thumbnail || "/placeholder.svg?height=200&width=400"}
          alt={design.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-card-foreground line-clamp-1">{design.title}</h3>
          <p className="text-sm text-muted-foreground capitalize">{design.roomType.replace("-", " ")}</p>
        </div>

        {design.notes && <p className="text-sm text-muted-foreground line-clamp-2">{design.notes}</p>}

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {formattedDate}
          </div>

          <Button asChild size="sm" variant="ghost">
            <Link href={`/designs/${design.id}`}>
              View
              <ExternalLink className="h-3 w-3 ml-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
