import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveTab } from '../store';

const Tabs = () => {
  const dispatch = useDispatch();
  const { activeTab } = useSelector(state => state.localists);

  const handleTabChange = (tab) => {
    dispatch(setActiveTab(tab));
  };

  return (
    <div className="tabs">
      <button 
        className={`tab ${activeTab === 'matches' ? 'active' : ''}`}
        onClick={() => handleTabChange('matches')}
      >
        Your matches
      </button>
      <button 
        className={`tab ${activeTab === 'replies' ? 'active' : ''}`}
        onClick={() => handleTabChange('replies')}
      >
        Replies
      </button>
    </div>
  );
};

export default Tabs;
