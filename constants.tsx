import React from 'react';
import { Article, PodcastEpisode, SocialLink } from './types';
import { Instagram, Twitter, Youtube, Music, Disc, Mic2, Camera, ExternalLink } from 'lucide-react';

// Using high-quality Unsplash images that match the "Unrecorded" aesthetic
// Dark, moody, neon, flash photography, diverse models.

export const HERO_ARTICLE: Article = {
  id: '1',
  title: "LONDON'S SONIC UNDERGROUND",
  subtitle: "How a new generation of pirate radio collectives is reclaiming the airwaves.",
  category: 'Feature',
  author: "Kwadwo Amponsah",
  imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop", // Dark atmospheric crowd / Red lights
  date: "NOV 02",
  readTime: "6 MIN"
};

export const DIGEST_IMAGE_URL = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"; // Abstract liquid texture

export const LATEST_ARTICLES: Article[] = [
  {
    id: '2',
    title: "DIGITAL BRUTALISM: WEB DESIGN 2024",
    category: 'Culture',
    author: "Elena Rossi",
    imageUrl: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2070&auto=format&fit=crop", // Cyberpunk/Neon/Tech
    date: "OCT 30"
  },
  {
    id: '3',
    title: "THE ART OF THE ROLLOUT",
    category: 'Music',
    author: "Tyrell Hampton",
    imageUrl: "https://images.unsplash.com/photo-1629821696010-85f0965d496a?q=80&w=2070&auto=format&fit=crop", // Vinyl vibe
    date: "OCT 28"
  },
  {
    id: '4',
    title: "FILM GRAIN & FLASH",
    category: 'BTS',
    author: "Sarah Jenkins",
    imageUrl: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=2070&auto=format&fit=crop", // Vintage Camera
    date: "OCT 25"
  }
];

export const PODCAST_EPISODE: PodcastEpisode = {
  id: 'p1',
  title: "UNRECORDED RADIO 004",
  guest: "LITTLE SIMZ",
  duration: "58:20",
  imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?q=80&w=2070&auto=format&fit=crop" // Dark studio microphone
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'IG', url: '#', icon: <Instagram size={18} />, username: '@unrecorded' },
  { platform: 'YT', url: '#', icon: <Youtube size={18} />, username: 'UNRECORDED TV' },
  { platform: 'SP', url: '#', icon: <Music size={18} />, username: 'PLAYLISTS' },
];

export const CATEGORIES = [
  { name: 'Music', color: 'bg-uw-accent text-black', icon: <Disc size={16} /> },
  { name: 'Culture', color: 'bg-white text-black', icon: <Mic2 size={16} /> },
  { name: 'Style', color: 'bg-uw-red text-white', icon: <Camera size={16} /> },
];