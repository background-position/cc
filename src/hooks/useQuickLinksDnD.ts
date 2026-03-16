import { useState } from 'react'
import {
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
  DragStartEvent,
  DragEndEvent
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { QuickLinkItem, FolderItem } from '@/lib/types'
import { updateTree, findItemById } from '@/lib/helpers'

interface UseQuickLinksDnDProps {
  rootItems: QuickLinkItem[]
  setRootItems: (items: QuickLinkItem[]) => void
  currentFolder: FolderItem | null
}

export const useQuickLinksDnD = ({
  rootItems,
  setRootItems,
  currentFolder
}: UseQuickLinksDnDProps) => {
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const targetId = currentFolder ? currentFolder.id : null

      const newRootItems = updateTree(rootItems, targetId, (items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id)
        const newIndex = items.findIndex((item) => item.id === over.id)
        return arrayMove(items, oldIndex, newIndex)
      })

      setRootItems(newRootItems)
    }

    setActiveId(null)
  }

  const activeItem = activeId ? findItemById(rootItems, activeId) : null

  return {
    activeId,
    activeItem,
    sensors,
    handleDragStart,
    handleDragEnd
  }
}
