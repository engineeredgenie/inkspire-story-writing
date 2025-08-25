export interface StoryInterface {
  _id: string;
  userId: string;
  title: string;
  content: string;
  order: number;
  pinned: boolean;
  createdAt: string;  // ISO date string
  updatedAt: string;  // ISO date string
  __v: number;
}
