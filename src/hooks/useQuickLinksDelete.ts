import { useState } from 'react'
import { QuickLinkItem, FolderItem } from '@/lib/types'
import { updateTree } from '@/lib/helpers'

interface UseQuickLinksDeleteProps {
  rootItems: QuickLinkItem[]
  setRootItems: (items: QuickLinkItem[]) => void
  currentFolder: FolderItem | null
}

export const useQuickLinksDelete = ({
  rootItems,
  setRootItems,
  currentFolder
}: UseQuickLinksDeleteProps) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  const handleDeleteItem = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    e.stopPropagation()
    setDeleteConfirmId(id)
  }

  const confirmDelete = () => {
    if (deleteConfirmId) {
      const targetId = currentFolder ? currentFolder.id : null
      const newRootItems = updateTree(rootItems, targetId, (children) =>
        children.filter((i) => i.id !== deleteConfirmId)
      )
      setRootItems(newRootItems)
      setDeleteConfirmId(null)
    }
  }

  return {
    deleteConfirmId,
    setDeleteConfirmId,
    handleDeleteItem,
    confirmDelete
  }
}
