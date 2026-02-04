
export interface Comment {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  text: string;
  timeAgo: string;
}

export interface ProductCard {
  id: string;
  title: string;
  author: string;
  thumbnail: string;
  isFree: boolean;
  likes: string;
  users: string;
  type: 'chakra' | 'horizon' | 'venus';
}
