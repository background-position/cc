import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useTranslation } from 'react-i18next'

interface ImportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onImport: () => void
  onSkip: () => void
}

export const ImportDialog: React.FC<ImportDialogProps> = ({
  open,
  onOpenChange,
  onImport,
  onSkip
}) => {
  const { t } = useTranslation()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('quickLinks.importBookmarks')}</DialogTitle>
          <DialogDescription>
            {t('quickLinks.importBookmarksDesc')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onSkip}>
            {t('quickLinks.noThanks')}
          </Button>
          <Button onClick={onImport}>
            {t('quickLinks.yesImport')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
