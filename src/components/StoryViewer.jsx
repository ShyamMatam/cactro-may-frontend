import React, { useState, useEffect, useRef } from 'react';
import './StoryViewer.css';

const STORY_DURATION = 5000;

const StoryViewer = ({ user, storyIndex, onNavigate, onClose }) => {
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedTimeRef = useRef(0);

  const stories = user.items;
  const currentStory = stories[storyIndex];

  useEffect(() => {
    setProgress(0);
    pausedTimeRef.current = 0;
    startTimeRef.current = null;
    
    if (!isPaused) {
      startAnimation();
    }
    
    return () => cancelAnimation();
  }, [user.userId, storyIndex, isPaused]);

  const startAnimation = () => {
    cancelAnimation();
    
    const animate = (time) => {
      if (!startTimeRef.current) {
        startTimeRef.current = time - pausedTimeRef.current;
      }
      
      const elapsed = time - startTimeRef.current;
      const currentProgress = Math.min((elapsed / STORY_DURATION) * 100, 100);
      
      setProgress(currentProgress);

      if (currentProgress < 100) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        handleNavigate(1);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  const cancelAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const handlePointerDown = () => {
    setIsPaused(true);
    if (startTimeRef.current) {
      pausedTimeRef.current = performance.now() - startTimeRef.current;
    }
    cancelAnimation();
  };

  const handlePointerUp = () => {
    setIsPaused(false);
  };

  const handleNavigate = (direction) => {
    // If going back on the very first story of the entire feed (handled by parent checking, but we can prevent duplicate call)
    // Actually let parent decide, but if parent does nothing, we need to reset progress.
    const result = onNavigate(direction);
    if (result === 'reset') {
      setProgress(0);
      pausedTimeRef.current = 0;
      startTimeRef.current = null;
      if (!isPaused) startAnimation();
    }
  };

  const handleClick = (e, direction) => {
    e.stopPropagation();
    handleNavigate(direction);
  };

  if (!currentStory) return null;

  return (
    <div className="story-viewer-overlay">
      <div 
        className="story-viewer-container"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div className="story-progress-container">
          {stories.map((story, i) => {
            let barProgress = 0;
            if (i < storyIndex) barProgress = 100;
            else if (i === storyIndex) barProgress = progress;

            return (
              <div key={story.id} className="story-progress-bg">
                <div 
                  className="story-progress-fill" 
                  style={{ width: `${barProgress}%` }}
                />
              </div>
            );
          })}
        </div>

        <div className="story-header">
          <div className="story-user-info">
            <img src={user.avatar} alt="" className="story-user-avatar" />
            <span className="story-user-name">{user.name}</span>
            <span className="story-timestamp">{currentStory.timestamp}</span>
          </div>
          <button className="story-close-btn" onClick={(e) => { e.stopPropagation(); onClose(); }}>
            &times;
          </button>
        </div>

        <div className="story-image-container">
          <img 
            src={currentStory.imageUrl} 
            alt="Story" 
            className="story-image" 
          />
        </div>

        <div className="story-nav-areas">
          <div className="story-nav-left" onClick={(e) => handleClick(e, -1)}></div>
          <div className="story-nav-right" onClick={(e) => handleClick(e, 1)}></div>
        </div>
      </div>
    </div>
  );
};

export default StoryViewer;
