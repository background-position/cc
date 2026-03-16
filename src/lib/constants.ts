import { QuickLinkItem } from './types'

// Default Data
// export const DEFAULT_LINKS: QuickLinkItem[] = Array.from(
//   { length: 30 },
//   (_, index) => {
//     const id = index + 1
//     if (id % 10 === 0) {
//       // Create a folder every 10th item
//       return {
//         id: `default-folder-${id}`,
//         type: 'folder',
//         title: `Folder ${id}`,
//         children: [
//           {
//             id: `folder-${id}-link-1`,
//             type: 'link',
//             title: `Inner Link ${id}-1`,
//             url: 'https://example.com',
//             icon: 'https://www.google.com/s2/favicons?domain=example.com&sz=64'
//           },
//           {
//             id: `folder-${id}-link-2`,
//             type: 'link',
//             title: `Inner Link ${id}-2`,
//             url: 'https://example.org',
//             icon: 'https://www.google.com/s2/favicons?domain=example.org&sz=64'
//           }
//         ]
//       }
//     }
//     return {
//       id: `default-link-${id}`,
//       type: 'link',
//       title: `Link ${id}`,
//       url: `https://example.com/${id}`,
//       icon: 'https://www.google.com/s2/favicons?domain=example.com&sz=64'
//     }
//   }
// )
export const DEFAULT_LINKS: QuickLinkItem[] = []
