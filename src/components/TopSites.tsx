import React, { useState, useEffect } from 'react'
import { Plus, X } from 'lucide-react'
import { getFaviconUrl } from '@/lib/helpers'
import { LinkItem } from '@/lib/types'
import { useTranslation } from 'react-i18next'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SiteItem } from '@/components/SiteItem'
import { useTopSitesStore } from '@/store/useTopSitesStore'
const TopSites: React.FC = () => {
  const { t } = useTranslation()
  const { topSites, setTopSites, addTopSite, removeTopSite } =
    useTopSitesStore()
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newSiteName, setNewSiteName] = useState('')
  const [newSiteUrl, setNewSiteUrl] = useState('')

  useEffect(() => {
    // Only load initial data if store is empty
    if (topSites.length === 0) {
      if (typeof chrome !== 'undefined' && chrome.topSites) {
        chrome.topSites.get((sites) => {
          const formattedSites: LinkItem[] = sites.slice(0, 10).map((site) => ({
            id: `top-site-${site.url}`,
            type: 'link',
            title: site.title,
            url: site.url,
            icon: getFaviconUrl(site.url)
          }))
          setTopSites(formattedSites)
        })
      } else {
        // Mock data for development
        setTopSites([
          {
            id: 'mock-1',
            type: 'link',
            title: 'Google',
            url: 'https://google.com',
            icon: getFaviconUrl('https://google.com')
          },
          {
            id: 'mock-2',
            type: 'link',
            title: 'GitHub',
            url: 'https://github.com',
            icon: getFaviconUrl('https://github.com')
          },
          {
            id: 'mock-3',
            type: 'link',
            title: 'YouTube',
            url: 'https://youtube.com',
            icon: getFaviconUrl('https://youtube.com')
          },
          {
            id: 'mock-4',
            type: 'link',
            title: 'Twitter',
            url: 'https://twitter.com',
            icon: getFaviconUrl('https://twitter.com')
          },
          {
            id: 'mock-5',
            type: 'link',
            title: 'Reddit',
            url: 'https://reddit.com',
            icon: getFaviconUrl('https://reddit.com')
          }
        ])
      }
    }
  }, [])

  const handleAddSite = (e: React.FormEvent) => {
    e.preventDefault()
    if (newSiteName && newSiteUrl) {
      let formattedUrl = newSiteUrl
      if (
        !formattedUrl.startsWith('http://') &&
        !formattedUrl.startsWith('https://')
      ) {
        formattedUrl = `https://${formattedUrl}`
      }

      addTopSite({
        id: Date.now().toString(),
        type: 'link',
        title: newSiteName,
        url: formattedUrl,
        icon: getFaviconUrl(formattedUrl)
      })
      setNewSiteName('')
      setNewSiteUrl('')
      setIsAddOpen(false)
    }
  }

  if (topSites.length === 0 && !isAddOpen) return null

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex items-center gap-4 mb-4 px-4">
        <div className="h-px flex-1 bg-white/10"></div>
        <h2 className="text-white/80 text-sm font-medium whitespace-nowrap">
          {t('settings.mostVisited')}
        </h2>
        <div className="h-px flex-1 bg-white/10"></div>
      </div>
      <div className="grid grid-cols-5 gap-4 justify-items-center">
        {topSites.map((site) => (
          <SiteItem
            key={site.id}
            title={site.title}
            url={site.url}
            icon={site.icon}
            onDelete={() => removeTopSite(site.id)}
          />
        ))}

        {topSites.length < 10 && (
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <button className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-white/10 transition-all duration-200 group hover:scale-105">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2 border-2 border-dashed border-white/50 group-hover:border-white transition-colors">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs text-white font-medium drop-shadow-md">
                  {t('settings.topSites.add')}
                </span>
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{t('settings.topSites.addTitle')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddSite}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      {t('settings.topSites.name')}
                    </Label>
                    <Input
                      id="name"
                      value={newSiteName}
                      onChange={(e) => setNewSiteName(e.target.value)}
                      className="col-span-3"
                      autoFocus
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="url" className="text-right">
                      {t('settings.topSites.url')}
                    </Label>
                    <Input
                      id="url"
                      value={newSiteUrl}
                      onChange={(e) => setNewSiteUrl(e.target.value)}
                      className="col-span-3"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">{t('settings.topSites.addBtn')}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

export default TopSites
