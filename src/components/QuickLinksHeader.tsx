import React from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FolderItem } from '@/lib/types'
import { useTranslation } from 'react-i18next'

interface QuickLinksHeaderProps {
  currentFolder: FolderItem | null
  onBack: () => void
}

export const QuickLinksHeader: React.FC<QuickLinksHeaderProps> = ({
  currentFolder,
  onBack
}) => {
  const { t } = useTranslation()

  if (currentFolder) {
    return (
      <div className="flex items-center gap-2 mb-4 text-white/90">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="hover:bg-white/20 text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <span className="text-lg font-medium">{currentFolder.title}</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 mb-4 px-4">
      <div className="h-px flex-1 bg-white/10"></div>
      <h2 className="text-white/80 text-sm font-medium whitespace-nowrap">
        {t('settings.bookmarks')}
      </h2>
      <div className="h-px flex-1 bg-white/10"></div>
    </div>
  )
}
