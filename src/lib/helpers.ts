import { QuickLinkItem } from './types'

// Helper Functions
export const getFaviconUrl = (url: string) => {
  try {
    const urlObj = new URL(url)
    return `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`
  } catch {
    return ''
  }
}

export const processBookmarkNode = (
  node: chrome.bookmarks.BookmarkTreeNode
): QuickLinkItem | null => {
  if (node.url) {
    // It's a link
    return {
      id: node.id,
      type: 'link',
      title: node.title,
      url: node.url,
      icon: getFaviconUrl(node.url)
    }
  } else if (node.children) {
    const children = node.children
      .map(processBookmarkNode)
      .filter((item): item is QuickLinkItem => item !== null)

    return {
      id: node.id,
      type: 'folder',
      title: node.title,
      children
    }
  }
  return null
}

export const updateTree = (
  items: QuickLinkItem[],
  targetFolderId: string | null,
  action: (children: QuickLinkItem[]) => QuickLinkItem[]
): QuickLinkItem[] => {
  if (targetFolderId === null) {
    // Update root
    return action(items)
  }

  return items.map((item) => {
    if (item.type === 'folder') {
      if (item.id === targetFolderId) {
        return { ...item, children: action(item.children) }
      }
      // Recursively search
      return {
        ...item,
        children: updateTree(item.children, targetFolderId, action)
      }
    }
    return item
  })
}

export const findItemById = (
  items: QuickLinkItem[],
  id: string
): QuickLinkItem | null => {
  for (const item of items) {
    if (item.id === id) return item
    if (item.type === 'folder') {
      const found = findItemById(item.children, id)
      if (found) return found
    }
  }
  return null
}
