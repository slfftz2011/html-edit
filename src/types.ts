export type ThemeName = 'light' | 'dark' | 'bright';
export type View = 'editor' | 'examples' | 'resources' | 'problems';

export interface ExampleItem {
  id: string;
  title: string;
  desc: string;
  code: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  url: string;
  desc: string;
}