
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Comment } from '../types';

const initialComments: Comment[] = [
  {
    id: '1',
    author: 'UXCrush_Studio',
    handle: '@uxcrush_studio',
    avatar: 'https://picsum.photos/seed/u1/100/100',
    text: 'Aww Love it!',
    timeAgo: '3 months ago'
  },
  {
    id: '2',
    author: 'Friday Candour',
    handle: '@fridaycandour',
    avatar: 'https://picsum.photos/seed/u2/100/100',
    text: 'looks terrible.',
    timeAgo: '6 months ago'
  },
  {
    id: '3',
    author: 'eyiowuawi.timileyin',
    handle: '@eyiowuawitimile',
    avatar: 'https://picsum.photos/seed/u3/100/100',
    text: 'This is nice!',
    timeAgo: '1 year ago'
  },
  {
    id: '4',
    author: 'Alex Di Guardo',
    handle: '@alexdiguardo1',
    avatar: 'https://picsum.photos/seed/u4/100/100',
    text: 'Gave me great inspiration for a project I\'m working on',
    timeAgo: '2 years ago'
  }
];

const CommentsSection: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');

  const handlePost = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: Date.now().toString(),
      author: 'You',
      handle: '@you',
      avatar: 'https://picsum.photos/seed/me/100/100',
      text: newComment,
      timeAgo: 'just now'
    };
    setComments([comment, ...comments]);
    setNewComment('');
  };

  return (
    <div className="space-y-8">
      <div className="flex space-x-4">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center font-bold">
          Y
        </div>
        <div className="flex-1 space-y-3">
          <textarea 
            placeholder="Add a comment"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full bg-[#1e1e1e] border border-gray-800 rounded-lg p-4 min-h-[100px] text-sm focus:outline-none focus:border-blue-600 transition-colors"
          />
          <div className="flex justify-end">
            <button 
              onClick={handlePost}
              className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-gray-300 px-6 py-2 rounded-lg text-sm font-bold transition-colors"
            >
              Post
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-gray-800 pb-2">
        <span className="text-sm font-bold text-gray-400">{comments.length} comments</span>
        <button className="flex items-center text-sm font-bold text-gray-400 hover:text-white transition-colors">
          All <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </div>

      <div className="space-y-8">
        {comments.map((comment) => (
          <div key={comment.id} className="flex space-x-4">
            <img src={comment.avatar} alt={comment.author} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-sm">
                <span className="font-bold text-white hover:underline cursor-pointer">{comment.author}</span>
                <span className="text-gray-500">{comment.handle}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-500">{comment.timeAgo}</span>
              </div>
              <p className="text-sm text-gray-300 whitespace-pre-wrap">{comment.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentsSection;
