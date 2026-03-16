import React, { useState, useEffect } from 'react'
import { Settings, Bookmark, User as UserIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useSettingsStore } from '@/store/useSettingsStore'

const Header: React.FC = () => {
  const { t, i18n } = useTranslation()
  const {
    userName,
    userEmail,
    backgroundUrl,
    setUserName,
    setUserEmail,
    setBackgroundUrl,
    setLanguage
  } = useSettingsStore()

  // Local state for the form, to avoid updating store on every keystroke if desired,
  // but for simplicity and immediate feedback, we can bind directly or use local state and save on confirm.
  // Using local state for form editing to support "Save" button pattern.
  const [localName, setLocalName] = useState(userName)
  const [localEmail, setLocalEmail] = useState(userEmail)
  const [localBgUrl, setLocalBgUrl] = useState(backgroundUrl)
  const [isOpen, setIsOpen] = useState(false)

  // Sync local state with store when dialog opens or store changes
  useEffect(() => {
    setLocalName(userName)
    setLocalEmail(userEmail)
    setLocalBgUrl(backgroundUrl)
  }, [userName, userEmail, backgroundUrl, isOpen])

  const handleSaveName = () => {
    setUserName(localName)
    setUserEmail(localEmail)
    setBackgroundUrl(localBgUrl)
    setIsOpen(false)
  }

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
    setLanguage(lng)
  }

  const handleImportBookmarks = () => {
    // Dispatch event to open import dialog
    window.dispatchEvent(new Event('open-import-dialog'))
  }

  return (
    <>
      {/* User Info - Top Left */} {/* 用户信息 - 左上角 */}
      <div className="absolute top-0 left-0 p-4 z-50 flex items-center gap-3">
        <Avatar className="h-10 w-10 border-2 border-white/20 shadow-md">
          {/* Since we can't easily get google avatar without complex OAuth, we use a placeholder or gravatar if email exists */}
          {/* 由于我们无法轻松获取谷歌头像（需要复杂的 OAuth），如果存在电子邮件，我们使用占位符或 gravatar */}
          <AvatarImage src={`https://www.gravatar.com/avatar/?d=mp`} />
          <AvatarFallback className="bg-white/20 text-white font-medium">
            {userEmail ? (
              userEmail[0].toUpperCase()
            ) : (
              <UserIcon className="h-5 w-5" />
            )}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col text-white drop-shadow-md mr-2">
          <span className="font-medium text-sm leading-tight">
            {userName || userEmail?.split('@')[0] || t('settings.yourName')}
          </span>
          {userEmail && (
            <span className="text-xs opacity-80 leading-tight">
              {userEmail}
            </span>
          )}
        </div>
        {/* Import Bookmarks Button */} {/* 导入书签按钮 */}
        <Button
          variant="secondary"
          size="sm"
          className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm h-8"
          onClick={handleImportBookmarks}
        >
          <Bookmark className="mr-1.5 h-3.5 w-3.5" />
          {t('settings.importBookmarks')}
        </Button>
      </div>
      {/* Settings - Top Right */} {/* 设置 - 右上角 */}
      <header className="absolute top-0 right-0 p-4 z-50">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors">
              <Settings className="w-6 h-6" />
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>{t('settings.title')}</DialogTitle>
              <DialogDescription>{t('settings.description')}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  {t('settings.yourName')}
                </Label>
                <Input
                  id="name"
                  value={localName}
                  onChange={(e) => setLocalName(e.target.value)}
                  placeholder={t('settings.enterName')}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="email"
                  value={localEmail}
                  onChange={(e) => setLocalEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="background" className="text-right">
                  {t('settings.background')}
                </Label>
                <Input
                  id="background"
                  value={localBgUrl}
                  onChange={(e) => setLocalBgUrl(e.target.value)}
                  placeholder={t('settings.enterBackground')}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="language" className="text-right">
                  {t('settings.language')}
                </Label>
                <Select
                  onValueChange={changeLanguage}
                  defaultValue={i18n.language}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder={t('settings.selectLanguage')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="zh">中文</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSaveName}>
                {t('settings.saveChanges')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>
    </>
  )
}

export default Header
