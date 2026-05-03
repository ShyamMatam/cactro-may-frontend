import React, { useState, useEffect } from 'react';
import StoryThumbnail from './StoryThumbnail';
import StoryViewer from './StoryViewer';
import InstagramPost from './InstagramPost';
import './InstagramStories.css';

const InstagramStories = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeUserIndex, setActiveUserIndex] = useState(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await fetch('/stories.json');
        if (!response.ok) {
          throw new Error('Failed to fetch stories');
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  const handleUserClick = (user) => {
    const index = users.findIndex(u => u.userId === user.userId);
    setActiveUserIndex(index);
    setActiveStoryIndex(0); // Start from first story of clicked user
  };

  const handleCloseViewer = () => {
    setActiveUserIndex(null);
    setActiveStoryIndex(0);
  };

  const handleNavigate = (direction) => {
    if (activeUserIndex === null) return;

    const currentUser = users[activeUserIndex];
    
    if (direction === 1) { // Next
      if (activeStoryIndex < currentUser.items.length - 1) {
        // Next story, same user
        setActiveStoryIndex(prev => prev + 1);
      } else {
        // Next user
        if (activeUserIndex < users.length - 1) {
          setActiveUserIndex(prev => prev + 1);
          setActiveStoryIndex(0);
        } else {
          // No more users, close
          handleCloseViewer();
        }
      }
    } else { // Previous
      if (activeStoryIndex > 0) {
        // Previous story, same user
        setActiveStoryIndex(prev => prev - 1);
      } else {
        // Previous user
        if (activeUserIndex > 0) {
          const prevUserIndex = activeUserIndex - 1;
          setActiveUserIndex(prevUserIndex);
          setActiveStoryIndex(users[prevUserIndex].items.length - 1); // Go to their last story
        } else {
          // Very first user, first story -> just reset progress
          return 'reset';
        }
      }
    }
  };

  if (loading) return <div className="stories-loading">Loading stories...</div>;
  if (error) return <div className="stories-error">Error: {error}</div>;

  return (
    <div className="instagram-stories-container">
      <div className="stories-list-container">
        <div className="stories-list">
          {users.map(user => (
            <StoryThumbnail 
              key={user.userId} 
              user={user} 
              onClick={handleUserClick} 
            />
          ))}
        </div>
      </div>

      {/* Mock Instagram Feed Post */}
      <InstagramPost />

      {activeUserIndex !== null && (
        <StoryViewer 
          user={users[activeUserIndex]}
          storyIndex={activeStoryIndex}
          onClose={handleCloseViewer}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
};

export default InstagramStories;
