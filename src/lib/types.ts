export interface LinkItem {
  id: string
  type: 'link'
  title: string
  url: string
  icon: string
}

export interface FolderItem {
  id: string
  type: 'folder'
  title: string
  children: (LinkItem | FolderItem)[]
}

export type QuickLinkItem = LinkItem | FolderItem
