import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Header from './components/Header';
import Tabs from './components/Tabs';
import Filters from './components/Filters';
import ProfessionalCard from './components/ProfessionalCard';
import { useSelector } from 'react-redux';
import './styles/App.css';

const AppContent = () => {
  const { professionals, activeTab } = useSelector(state => state.localists);

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <h1 className="page-title">Web Designer</h1>
          
          <Tabs />
          
          {activeTab === 'matches' && (
            <>
              <div className="sub-title" style={{ textAlign: 'center', marginBottom: '20px', fontSize: '16px', color: '#666' }}>
                Your Top 5 local professional matches are below. You can contact any of our professionals to get more information using the contact button.
              </div>
              
              <Filters />
              
              <div className="recommendation-banner">
                <div className="recommendation-text">
                  <strong>Recommended:</strong> Request replies from your <strong>top 5 matches</strong> to hear back faster
                </div>
                <button className="request-matches-btn">Request your best matches here</button>
              </div>
              
              <div className="cta-button">
                <button className="cta-btn">Request Your 5 Top Matches Here</button>
              </div>
              
              <div className="professionals-list">
                {professionals.map((professional) => (
                  <ProfessionalCard 
                    key={professional.id} 
                    professional={professional} 
                  />
                ))}
              </div>
              
              <div className="see-more-section">
                <button className="see-more-btn">See More Professionals</button>
              </div>
            </>
          )}
          
          {activeTab === 'replies' && (
            <div style={{ 
              padding: '60px 20px', 
              textAlign: 'center',
              color: '#666',
              fontSize: '16px'
            }}>
              <p>No replies yet. Request matches to start receiving replies from professionals.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
