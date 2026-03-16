import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { QuickLinkItem } from '@/lib/types'
import { SiteItem } from '@/components/SiteItem'

interface SortableItemProps {
  item: QuickLinkItem
  onEnterFolder: (folderId: string) => void
  onDelete: (e: React.MouseEvent, id: string) => void
  t: (key: string) => string
}

export const SortableItem: React.FC<SortableItemProps> = ({
  item,
  onEnterFolder,
  onDelete,
  t
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  }

  return (
    <SiteItem
      title={item.title}
      url={item.type === 'link' ? item.url : undefined}
      icon={item.type === 'link' ? item.icon : undefined}
      type={item.type}
      isDragging={isDragging}
      onClick={(e) => {
        if (item.type === 'folder' && !isDragging) {
          onEnterFolder(item.id)
        }
        if (isDragging) {
          e.preventDefault()
        }
      }}
      // onDelete={(e) => onDelete(e, item.id)} // Delete button commented out in original
      dndRef={setNodeRef}
      dndStyle={style}
      dndAttributes={attributes}
      dndListeners={listeners}
    />
  )
}
