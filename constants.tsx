import React from 'react';
import { View } from './types';
import { Timer, List, BarChart3, Tags } from 'lucide-react';

export const NAV_ITEMS = [
  { view: View.Timer, label: 'Timer', icon: <Timer size={24} /> },
  { view: View.History, label: 'History', icon: <List size={24} /> },
  { view: View.Stats, label: 'Stats', icon: <BarChart3 size={24} /> },
  { view: View.Tags, label: 'Tags', icon: <Tags size={24} /> },
];

export const TAG_COLORS = [
  'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 
  'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
  'bg-orange-500', 'bg-cyan-500', 'bg-lime-500', 'bg-emerald-500'
];

export const TAG_COLOR_MAP: { [key: string]: string } = {
  'bg-blue-500': '#3b82f6',
  'bg-green-500': '#22c55e',
  'bg-yellow-500': '#eab308',
  'bg-red-500': '#ef4444',
  'bg-purple-500': '#8b5cf6',
  'bg-pink-500': '#ec4899',
  'bg-indigo-500': '#6366f1',
  'bg-teal-500': '#14b8a6',
  'bg-orange-500': '#f97316',
  'bg-cyan-500': '#06b6d4',
  'bg-lime-500': '#84cc16',
  'bg-emerald-500': '#10b981',
  'bg-gray-500': '#6b7280' // For untagged sessions
};


export const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};