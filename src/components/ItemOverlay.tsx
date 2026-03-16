import React from 'react'
import { QuickLinkItem } from '@/lib/types'
import { SiteItem } from '@/components/SiteItem'

export const ItemOverlay: React.FC<{ item: QuickLinkItem }> = ({ item }) => {
  return (
    <SiteItem
      title={item.title}
      url={item.type === 'link' ? item.url : undefined}
      icon={item.type === 'link' ? item.icon : undefined}
      type={item.type}
      isDragging={true}
      wrapperClassName="bg-white/20 backdrop-blur-md rounded-lg w-full h-full"
    />
  )
}
