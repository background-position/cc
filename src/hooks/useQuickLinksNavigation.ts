import { useState, useMemo, useEffect } from 'react'
import { QuickLinkItem, FolderItem } from '@/lib/types'

export const useQuickLinksNavigation = (rootItems: QuickLinkItem[]) => {
  const [navStack, setNavStack] = useState<string[]>([])

  const { currentFolder, currentItems } = useMemo(() => {
    let folder: FolderItem | null = null
    let items = rootItems

    if (navStack.length > 0) {
      let validPath = true
      let tempItems = rootItems

      for (const folderId of navStack) {
        const foundFolder = tempItems.find(
          (i) => i.id === folderId && i.type === 'folder'
        ) as FolderItem | undefined
        
        if (foundFolder) {
          folder = foundFolder
          tempItems = foundFolder.children
        } else {
          validPath = false
          break
        }
      }

      if (validPath) {
        items = tempItems
      } else {
        items = []
      }
    }

    return { currentFolder: folder, currentItems: items }
  }, [navStack, rootItems])

  const handleEnterFolder = (folderId: string) => {
    setNavStack([...navStack, folderId])
  }

  const handleBack = () => {
    setNavStack(navStack.slice(0, -1))
  }

  return {
    navStack,
    currentFolder,
    currentItems,
    handleEnterFolder,
    handleBack
  }
}
