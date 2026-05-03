import React from 'react';
import './StoryThumbnail.css';

const StoryThumbnail = ({ user, onClick }) => {
  return (
    <div className="story-thumbnail" onClick={() => onClick(user)}>
      <div className="story-thumbnail-ring">
        <img 
          src={user.avatar} 
          alt={`${user.name}'s story`} 
          className="story-thumbnail-image" 
        />
      </div>
      <span className="story-thumbnail-name">{user.name}</span>
    </div>
  );
};

export default StoryThumbnail;
