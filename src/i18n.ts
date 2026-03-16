import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // not needed for react as it escapes by default
    },
    resources: {
      en: {
        translation: {
          settings: {
            title: 'Settings',
            description: 'Customize your new tab experience.',
            yourName: 'Your Name',
            enterName: 'Enter your name',
            saveChanges: 'Save Changes',
            language: 'Language',
            selectLanguage: 'Select Language',
            background: 'Background URL',
            enterBackground: 'Enter image URL',
            importBookmarks: 'Import Bookmarks',
            confirmDelete: 'Are you sure you want to delete this?',
            delete: 'Delete',
            cancel: 'Cancel',
            mostVisited: 'Most Visited',
            bookmarks: 'Bookmarks',
            topSites: {
              add: 'Add',
              addTitle: 'Add Top Site',
              addBtn: 'Add Site',
              name: 'Name',
              url: 'URL'
            }
          },
          quickLinks: {
            addNew: 'Add New',
            addLink: 'Add Link',
            addFolder: 'Add Folder',
            addShortcut: 'Add Shortcut',
            createFolder: 'Create Folder',
            addShortcutDesc: 'Add a new website shortcut.',
            createFolderDesc: 'Create a new folder to organize your shortcuts.',
            name: 'Name',
            url: 'URL',
            importBookmarks: 'Import Bookmarks?',
            importBookmarksDesc:
              'Would you like to import your Chrome bookmarks into the Quick Links?',
            noThanks: 'No, Thanks',
            yesImport: 'Yes, Import',
            deleteFolder: 'Delete Folder',
            removeShortcut: 'Remove shortcut'
          },
          search: {
            placeholder: 'Search Google...'
          },
          greeting: {
            goodMorning: 'Good Morning',
            goodAfternoon: 'Good Afternoon',
            goodEvening: 'Good Evening'
          }
        }
      },
      zh: {
        translation: {
          settings: {
            title: '设置',
            description: '自定义您的新标签页体验。',
            yourName: '您的名字',
            enterName: '输入您的名字',
            saveChanges: '保存更改',
            language: '语言',
            selectLanguage: '选择语言',
            background: '背景图片链接',
            enterBackground: '输入图片链接',
            importBookmarks: '导入书签',
            confirmDelete: '确定要删除吗？',
            delete: '删除',
            cancel: '取消',
            mostVisited: '最常访问',
            bookmarks: '我的书签'
          },
          quickLinks: {
            addNew: '新增',
            addLink: '添加链接',
            addFolder: '添加文件夹',
            addShortcut: '添加快捷方式',
            createFolder: '创建文件夹',
            addShortcutDesc: '添加一个新的网站快捷方式。',
            createFolderDesc: '创建一个新文件夹来整理您的快捷方式。',
            name: '名称',
            url: '网址',
            importBookmarks: '导入书签？',
            importBookmarksDesc: '您想要将 Chrome 书签导入到快捷链接吗？',
            noThanks: '不，谢谢',
            yesImport: '是的，导入',
            deleteFolder: '删除文件夹',
            removeShortcut: '移除快捷方式'
          },
          search: {
            placeholder: '搜索 Google...'
          },
          greeting: {
            goodMorning: '早上好',
            goodAfternoon: '下午好',
            goodEvening: '晚上好'
          }
        }
      }
    }
  })

export default i18n
