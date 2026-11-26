export type Platform = 'Instagram' | 'TikTok' | 'X' | 'LinkedIn' | 'YouTube'
export interface Account { id: string; platform: Platform; handle: string; followers: number; connected: boolean }
export interface Post { id: string; platform: Platform; caption: string; campaign: string; date: string; likes: number; comments: number; shares: number; reach: number; clicks: number }
export const accounts: Account[] = [
  { id: 'a1', platform: 'Instagram', handle: '@northwind.studio', followers: 48213, connected: true },
  { id: 'a2', platform: 'TikTok', handle: '@northwind.studio', followers: 91347, connected: true },
  { id: 'a3', platform: 'X', handle: '@northwind', followers: 12048, connected: true },
  { id: 'a4', platform: 'LinkedIn', handle: 'Northwind Studio', followers: 8931, connected: false },
  { id: 'a5', platform: 'YouTube', handle: 'Northwind Studio', followers: 27406, connected: true },
]
export const posts: Post[] = [
  { id: 'p1', platform: 'Instagram', caption: 'Studio morning: how we plan a shoot in 20 minutes', campaign: 'Behind the scenes', date: '2026-11-22', likes: 2841, comments: 187, shares: 214, reach: 41208, clicks: 912 },
  { id: 'p2', platform: 'TikTok', caption: 'Three lighting setups, one small room', campaign: 'Tips series', date: '2026-11-21', likes: 15207, comments: 843, shares: 3211, reach: 184392, clicks: 2140 },
  { id: 'p3', platform: 'YouTube', caption: 'Full walkthrough: editing a product film', campaign: 'Tutorials', date: '2026-11-19', likes: 1932, comments: 141, shares: 96, reach: 28741, clicks: 1873 },
  { id: 'p4', platform: 'Instagram', caption: 'Client work: packaging shoot for Cedar Coffee', campaign: 'Client work', date: '2026-11-18', likes: 1744, comments: 98, shares: 121, reach: 24817, clicks: 642 },
  { id: 'p5', platform: 'X', caption: 'We are hiring a junior editor. Details in the thread.', campaign: 'Hiring', date: '2026-11-17', likes: 312, comments: 54, shares: 88, reach: 9314, clicks: 417 },
  { id: 'p6', platform: 'LinkedIn', caption: 'What a year of client work taught us about briefs', campaign: 'Thoughts', date: '2026-11-15', likes: 486, comments: 73, shares: 41, reach: 11208, clicks: 298 },
  { id: 'p7', platform: 'TikTok', caption: 'Before and after: colour grading a rainy street', campaign: 'Tips series', date: '2026-11-14', likes: 9843, comments: 512, shares: 1874, reach: 121576, clicks: 1298 },
  { id: 'p8', platform: 'Instagram', caption: 'New reel: the desk setup our editors actually use', campaign: 'Behind the scenes', date: '2026-11-12', likes: 2210, comments: 132, shares: 176, reach: 33490, clicks: 781 },
]
export const weekly = [
  { day: 'Mon', value: 12400 }, { day: 'Tue', value: 18200 }, { day: 'Wed', value: 15900 },
  { day: 'Thu', value: 22100 }, { day: 'Fri', value: 26800 }, { day: 'Sat', value: 31200 }, { day: 'Sun', value: 24700 },
]
export const platformReach = [
  { platform: 'Instagram', value: 99515 }, { platform: 'TikTok', value: 305968 },
  { platform: 'X', value: 9314 }, { platform: 'LinkedIn', value: 11208 }, { platform: 'YouTube', value: 28741 },
]
export const engagement = (p: Post) => (p.likes + p.comments + p.shares) / Math.max(p.reach, 1)
