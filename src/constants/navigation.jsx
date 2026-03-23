import { 
  FaTelegramPlane, FaInstagram, FaYoutube, FaTwitch, FaTwitter, 
  FaTiktok, FaDiscord, FaDonate, FaPatreon, FaBook, FaShoppingBag, FaEnvelope, FaBolt
} from 'react-icons/fa';

export const DOCK_APPS = [
  { id: 'yt', title: {ru: 'YouTube', en: 'YouTube'}, url: 'https://www.youtube.com/channel/UCiCdwVZBORkKjovjkjm6uNw', icon: <FaYoutube /> },
  { id: 'tg', title: {ru: 'Телеграм', en: 'Telegram'}, url: 'https://t.me/seven7nb', icon: <FaTelegramPlane /> },
  { id: 'tw', title: {ru: 'X', en: 'X'}, url: 'https://x.com/seven7nb', icon: <FaTwitter /> },
  { id: 'twich', title: {ru: 'Твич', en: 'Twitch'}, url: 'https://www.twitch.tv/7nblife', icon: <FaTwitch /> },
  { id: 'disc', title: {ru: 'Дискорд', en: 'Discord'}, url: 'https://discord.gg/qsrYzpny', icon: <FaDiscord /> },
];

export const LAUNCHPAD_CATEGORIES = [
  {
    title: {ru: 'СТРИМИНГ И ВИДЕО', en: 'STREAMING & VIDEO'},
    apps: [
      { id: 'yt-main', title: {ru: 'YouTube (основа)', en: 'YouTube Core'}, url: 'https://www.youtube.com/channel/UCiCdwVZBORkKjovjkjm6uNw', icon: <FaYoutube /> },
      { id: 'twitch', title: {ru: 'Twitch', en: 'Twitch'}, url: 'https://www.twitch.tv/7nblife', icon: <FaTwitch /> },
      { id: 'youtube-news', title: {ru: 'YouTube Новости', en: 'YouTube News'}, url: 'https://www.youtube.com', icon: <FaYoutube /> },
    ]
  },
  {
    title: {ru: 'СОЦИАЛЬНЫЕ СЕТИ', en: 'SOCIAL NETWORKS'},
    apps: [
      { id: 'x', title: {ru: 'X (Twitter)', en: 'X (Twitter)'}, url: 'https://x.com/seven7nb', icon: <FaTwitter /> },
      { id: 'inst', title: {ru: 'Instagram', en: 'Instagram'}, url: 'https://www.instagram.com/sakovich7nb', icon: <FaInstagram /> },
      { id: 'tg', title: {ru: 'Телеграм', en: 'Telegram'}, url: 'https://t.me/seven7nb', icon: <FaTelegramPlane /> },
      { id: 'disc', title: {ru: 'Дискорд', en: 'Discord'}, url: 'https://discord.gg/qsrYzpny', icon: <FaDiscord /> },
      { id: 'tiktok', title: {ru: 'TikTok', en: 'TikTok'}, url: 'https://www.tiktok.com/@7seven7nb', icon: <FaTiktok /> },
    ]
  },
  {
    title: {ru: 'МОНЕТИЗАЦИЯ', en: 'MONETIZATION'},
    apps: [
      { id: 'donate', title: {ru: 'DonationAlerts', en: 'DonationAlerts'}, url: 'https://www.donationalerts.com/r/7nb', icon: <FaDonate /> },
      { id: 'boosty', title: {ru: 'Boosty', en: 'Boosty'}, url: 'https://boosty.to/7nb', icon: <FaBolt /> },
      { id: 'patreon', title: {ru: 'Patreon', en: 'Patreon'}, url: 'https://www.patreon.com/cw/7NB', icon: <FaPatreon /> }
    ]
  },
  {
    title: {ru: 'МАГАЗИН', en: 'SHOP'},
    apps: [
      { id: 'books', title: {ru: 'Книги', en: 'Books'}, url: '#', icon: <FaBook /> },
      { id: 'merch', title: {ru: 'Мерч', en: 'Merch'}, url: '#', icon: <FaShoppingBag /> },
    ]
  },
];