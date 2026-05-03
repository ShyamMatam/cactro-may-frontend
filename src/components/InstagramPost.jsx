import React from 'react';
import './InstagramPost.css';

const InstagramPost = () => {
  return (
    <div className="instagram-post">
      <div className="post-header">
        <img src="/images/story_image_3.png" alt="Odinson" className="post-avatar" />
        <span className="post-username">Odinson</span>
      </div>
      <div className="post-image-container">
        <img src="/images/story_image_1.png" alt="Post" className="post-image" />
      </div>
      <div className="post-actions">
        <span className="post-action-icon">❤️</span>
        <span className="post-action-icon" style={{ transform: 'scaleX(-1)' }}>💬</span>
        <span className="post-action-icon">↗️</span>
      </div>
      <div className="post-caption-section">
        <span className="post-likes">1,234 likes</span>
        <div className="post-caption">
          <span className="post-username">Odinson</span> 
          <span className="caption-text"> enjoying the beautiful sunset! 🌅 #sunset #vibes</span>
        </div>
      </div>
    </div>
  );
};

export default InstagramPost;
