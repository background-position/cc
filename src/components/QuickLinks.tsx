import React from 'react'
import { useTranslation } from 'react-i18next'
import { DndContext, closestCenter, DragOverlay } from '@dnd-kit/core'
import { useQuickLinksStore } from '@/store/useQuickLinksStore'
import { useBookmarks } from '@/hooks/useBookmarks'
import { useQuickLinksNavigation } from '@/hooks/useQuickLinksNavigation'
import { useQuickLinksPagination } from '@/hooks/useQuickLinksPagination'
import { useQuickLinksDnD } from '@/hooks/useQuickLinksDnD'
import { useQuickLinksDelete } from '@/hooks/useQuickLinksDelete'
import { QuickLinksHeader } from './QuickLinksHeader'
import { QuickLinksGrid } from './QuickLinksGrid'
import { ItemOverlay } from './ItemOverlay'
import { ImportDialog } from './ImportDialog'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'

interface QuickLinksProps {
  rows?: number
}

const QuickLinks: React.FC<QuickLinksProps> = ({ rows = 4 }) => {
  const { t } = useTranslation()
  const { items: rootItems, setItems: setRootItems } = useQuickLinksStore()

  // Navigation Hook
  const {
    navStack,
    currentFolder,
    currentItems,
    handleEnterFolder,
    handleBack
  } = useQuickLinksNavigation(rootItems)

  // Pagination Hook
  const ITEMS_PER_ROW = 5
  const ITEMS_PER_PAGE = rows * ITEMS_PER_ROW

  const {
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedItems,
    handleNextPage,
    handlePrevPage,
    direction
  } = useQuickLinksPagination(currentItems, ITEMS_PER_PAGE, [navStack])

  // Drag and Drop Hook
  const { activeItem, sensors, handleDragStart, handleDragEnd } =
    useQuickLinksDnD({
      rootItems,
      setRootItems,
      currentFolder
    })

  // Delete Hook
  const {
    deleteConfirmId,
    setDeleteConfirmId,
    handleDeleteItem,
    confirmDelete
  } = useQuickLinksDelete({
    rootItems,
    setRootItems,
    currentFolder
  })

  // Import/Export Hook
  const {
    isImportDialogOpen,
    setIsImportDialogOpen,
    handleImportBookmarks,
    handleSkipImport
  } = useBookmarks()

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      {/* Navigation Header */}
      <QuickLinksHeader currentFolder={currentFolder} onBack={handleBack} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <QuickLinksGrid
          paginatedItems={paginatedItems}
          rows={rows}
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={handleNextPage}
          onPrev={handlePrevPage}
          onPageChange={setCurrentPage}
          onEnterFolder={handleEnterFolder}
          onDelete={handleDeleteItem}
          t={t}
          direction={direction}
        />

        <DragOverlay>
          {activeItem ? <ItemOverlay item={activeItem} /> : null}
        </DragOverlay>
      </DndContext>

      {/* Import Bookmarks Dialog */}
      <ImportDialog
        open={isImportDialogOpen}
        onOpenChange={setIsImportDialogOpen}
        onImport={handleImportBookmarks}
        onSkip={handleSkipImport}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={!!deleteConfirmId}
        onOpenChange={(open) => !open && setDeleteConfirmId(null)}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirmId(null)}
      />
    </div>
  )
}

export default QuickLinks
