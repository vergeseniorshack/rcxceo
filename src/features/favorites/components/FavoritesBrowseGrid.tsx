// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { OwnedGame } from '@/features/games-list/types'
import { FavoriteGameCard } from './FavoriteGameCard'
import { VirtualizedGameGrid } from '@/shared/components/VirtualizedGameGrid'

interface FavoritesBrowseGridProps {
  games: OwnedGame[]
  favoritedAppIds: Set<number>
  pendingAppIds: Set<number>
  onToggle: (game: OwnedGame) => void
}

export const FavoritesBrowseGrid = ({
  games,
  favoritedAppIds,
  pendingAppIds,
  onToggle,
}: FavoritesBrowseGridProps) => {
  return (
    <VirtualizedGameGrid
      games={games}
      renderCard={game => (
        <FavoriteGameCard
          game={game}
          isFavorited={favoritedAppIds.has(game.appId)}
          isPending={pendingAppIds.has(game.appId)}
          onToggle={() => onToggle(game)}
        />
      )}
    />
  )
}
