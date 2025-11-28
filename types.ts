import React from 'react';

export type Category = 'Music' | 'Culture' | 'Fashion' | 'Podcast' | 'BTS' | 'Feature';

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  category: Category;
  author: string;
  imageUrl: string;
  date: string;
  readTime?: string;
  featured?: boolean;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  guest: string;
  duration: string;
  imageUrl: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
  username: string;
}