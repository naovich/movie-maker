import { MapPin, Eye, Edit2, Trash2 } from "lucide-react"
import { Card } from "../ui"
import type { Location } from "../../stores/storyboardStore"

interface LocationCardProps {
  location: Location
}

export default function LocationCard({ location }: LocationCardProps) {
  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      interior: "🏠",
      exterior: "🌳",
      urban: "🏙️",
      nature: "🌲",
    }
    return icons[type] || "📍"
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      interior: "Intérieur",
      exterior: "Extérieur",
      urban: "Urbain",
      nature: "Nature",
    }
    return labels[type] || type
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Image */}
      <div className="h-40 bg-gradient-to-br from-sky-500/20 to-sky-500/5 flex items-center justify-center relative overflow-hidden">
        {location.imageUrl ? (
          <img
            src={location.imageUrl}
            alt={location.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <MapPin className="w-16 h-16 text-sky-500/30" />
        )}

        {/* Badge de type */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-1 bg-background/90 backdrop-blur-sm rounded text-xs font-medium text-foreground flex items-center gap-1">
            <span>{getTypeIcon(location.type)}</span>
            {getTypeLabel(location.type)}
          </span>
        </div>

        {/* Actions overlay */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 bg-background rounded shadow-md hover:bg-background-secondary">
            <Eye className="w-4 h-4 text-foreground" />
          </button>
          <button className="p-2 bg-background rounded shadow-md hover:bg-background-secondary">
            <Edit2 className="w-4 h-4 text-foreground" />
          </button>
          <button className="p-2 bg-background rounded shadow-md hover:bg-background-secondary">
            <Trash2 className="w-4 h-4 text-error" />
          </button>
        </div>
      </div>

      {/* Informations */}
      <div className="p-3 space-y-2">
        <h4 className="font-semibold text-foreground">{location.name}</h4>

        {location.description && (
          <p className="text-xs text-foreground-secondary line-clamp-2">
            {location.description}
          </p>
        )}

        {location.tags && location.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {location.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-sky-500/10 text-sky-600 text-xs rounded"
              >
                {tag}
              </span>
            ))}
            {location.tags.length > 3 && (
              <span className="px-2 py-0.5 bg-background-secondary text-foreground-secondary text-xs rounded">
                +{location.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
