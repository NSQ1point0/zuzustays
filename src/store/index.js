import { configureStore, createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  filters: {
    rating: 'All ratings',
    location: 'All locations',
    responseTime: 'All response times'
  },
  sortBy: 'best match',
  activeTab: 'matches',
  professionals: [
    {
      id: 1,
      name: 'Starlink pvt. ltd',
      rating: 125,
      distance: '8 miles away',
      services: ['Full website design', 'Banner design', 'New pages'],
      description: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      image: './images/Starlink pvt. ltd.png'
    },
    {
      id: 2,
      name: 'Digital web pvt. ltd',
      rating: 124,
      distance: '8 miles away',
      multipleLocations: true,
      services: ['Full website design', 'Banner design', 'New pages'],
      description: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      image: './images/Digital web pvt. ltd.png'
    },
    {
      id: 3,
      name: 'Canva pvt. ltd',
      rating: 120,
      distance: '5.6 miles away',
      services: ['Full website design', 'Banner design', 'New pages'],
      description: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      image: './images/Canva pvt. ltd.png'
    },
    {
      id: 4,
      name: 'Bees pvt. ltd',
      rating: 121,
      distance: '5.6 miles away',
      services: ['Full website design', 'Banner design', 'New pages'],
      description: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      image: './images/Bees pvt. ltd.png'
    },
    {
      id: 5,
      name: 'ABC pvt. ltd',
      rating: 126,
      distance: '8 miles away',
      multipleLocations: true,
      services: ['Full website design', 'Banner design', 'New pages'],
      description: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      image: './images/ABC pvt. ltd.png'
    }
  ]
};

// Create slice
const localistsSlice = createSlice({
  name: 'localists',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      const { filterType, value } = action.payload;
      state.filters[filterType] = value;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    }
  }
});

export const { setFilter, setSortBy, setActiveTab } = localistsSlice.actions;

// Configure store
export const store = configureStore({
  reducer: {
    localists: localistsSlice.reducer
  }
});

export default store;
