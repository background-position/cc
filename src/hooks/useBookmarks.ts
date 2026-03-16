import { useState, useEffect } from 'react'
import { FolderItem, QuickLinkItem } from '@/lib/types'
import { processBookmarkNode } from '@/lib/helpers'
import { useQuickLinksStore } from '@/store/useQuickLinksStore'

export const useBookmarks = () => {
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false)
  const { setItems } = useQuickLinksStore()

  // --- Effects --- // 副作用
  useEffect(() => {
    // Listen for open-import-dialog event // 监听打开导入弹窗事件
    const handleOpenImportDialog = () => {
      setIsImportDialogOpen(true)
    }
    window.addEventListener('open-import-dialog', handleOpenImportDialog)

    return () => {
      window.removeEventListener('open-import-dialog', handleOpenImportDialog)
    }
  }, [])

  // --- Bookmark Import Logic --- // 书签导入逻辑
  const handleImportBookmarks = () => {
    // Clear existing data before importing // 在导入前清空现有数据
    setItems([])

    if (typeof chrome !== 'undefined' && chrome.bookmarks) {
      chrome.bookmarks.getTree((tree) => {
        if (tree.length > 0 && tree[0].children) {
          const importedItems = tree[0].children
            .map(processBookmarkNode)
            .filter((item): item is QuickLinkItem => item !== null)

          // If there is only one folder at the root level, import its children instead // 如果根级别只有一个文件夹，则导入其子项
          if (
            importedItems.length === 1 &&
            importedItems[0].type === 'folder'
          ) {
            const singleFolder = importedItems[0] as FolderItem
            setItems(singleFolder.children)
          } else {
            setItems(importedItems)
          }
        }
      })
    }
    localStorage.setItem('quick-links-imported', 'true')
    setIsImportDialogOpen(false)
  }

  const handleSkipImport = () => {
    localStorage.setItem('quick-links-imported', 'true')
    setIsImportDialogOpen(false)
  }

  return {
    isImportDialogOpen,
    setIsImportDialogOpen,
    handleImportBookmarks,
    handleSkipImport
  }
}

