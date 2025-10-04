"use client"

import { ROOM_TYPES } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"

interface RoomSelectorProps {
  onSelectRoom: (roomId: string) => void
}

export function RoomSelector({ onSelectRoom }: RoomSelectorProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
      {ROOM_TYPES.map((room) => (
        <Card
          key={room.id}
          className="border-border cursor-pointer transition-all hover:border-primary hover:shadow-lg"
          onClick={() => onSelectRoom(room.id)}
        >
          <CardContent className="pt-6 pb-6 text-center space-y-3">
            <div className="text-5xl">{room.icon}</div>
            <h3 className="text-lg font-semibold text-card-foreground">{room.name}</h3>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
