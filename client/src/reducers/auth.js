const initialState = { authData: null };

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'AUTH':
      try {
        localStorage.setItem('profile', JSON.stringify({ ...action.data }));
      } catch (error) {
        console.error('Error saving to localStorage', error);
      }
      return { ...state, authData: action.data };

    default:
      return state;
  }
};

export default authReducer;
