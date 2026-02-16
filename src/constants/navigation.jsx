import { 
  Send, Instagram, Youtube, Twitch, Twitter, 
  Music2, Globe, Video, Zap, Radio, 
  Heart, Star, DollarSign, Lock, 
  MessageSquare, Ghost, CreditCard, LayoutGrid 
} from 'lucide-react';

export const DOCK_APPS = [
  { id: 'tg', title: 'Telegram', url: 'https://t.me/seven7nb', icon: <Send strokeWidth={1.5} /> },
  { id: 'yt', title: 'YouTube', url: 'https://www.youtube.com/@7seven7nb', icon: <Youtube strokeWidth={1.5} /> },
  { id: 'inst', title: 'Instagram', url: 'https://www.instagram.com/sakovich7nb...', icon: <Instagram strokeWidth={1.5} /> },
  { id: 'tt', title: 'TikTok', url: 'https://www.tiktok.com/@7seven7nb...', icon: <Music2 strokeWidth={1.5} /> },
  { id: 'vk', title: 'VK Видео', url: 'https://vkvideo.ru/@club233732068', icon: <Video strokeWidth={1.5} /> },
];

export const LAUNCHPAD_CATEGORIES = [
  { 
    title: 'STREAMING & VIDEO', 
    apps: [
      { id: 'twitch', title: 'Twitch', url: 'https://www.twitch.tv/7nblife', icon: <Twitch /> },
      { id: 'kick', title: 'Kick', url: 'https://kick.com/7nblife', icon: <Zap /> },
      { id: 'rumble', title: 'Rumble', url: 'https://rumble.com/user/Seven7NB', icon: <Radio /> },
      { id: 'rutube', title: 'RUTUBE', url: 'https://rutube.ru/channel/71848516/', icon: <Video /> },
      { id: 'dzen', title: 'Дзен', url: 'https://dzen.ru/id/698708a270e05f1351e2a0ed', icon: <LayoutGrid /> },
    ]
  },
  { 
    title: 'SOCIAL NETWORKS', 
    apps: [
      { id: 'x', title: 'X (Twitter)', url: 'https://x.com/seven7nb', icon: <Twitter /> },
      { id: 'fb', title: 'Facebook', url: 'https://www.facebook.com/share/g/1Pu2Q9v8rP/', icon: <Globe /> },
      { id: 'ok', title: 'OK', url: 'https://ok.ru/group/70000045113011', icon: <Globe /> },
      { id: 'snap', title: 'Snapchat', url: '#', icon: <Ghost /> },
      { id: 'disc', title: 'Discord', url: '#', icon: <MessageSquare /> },
    ]
  },
  { 
    title: 'MONETIZATION', 
    apps: [
      { id: 'boosty', title: 'Boosty', url: 'https://boosty.to/7nb', icon: <DollarSign /> },
      { id: 'patreon', title: 'Patreon', url: 'https://www.patreon.com/cw/7NB', icon: <DollarSign /> },
      { id: 'of', title: 'OnlyFans', url: 'https://onlyfans.com/seven7nb', icon: <Lock /> },
      { id: 'da', title: 'DonationAlerts', url: '#', icon: <CreditCard /> },
    ]
  }
];