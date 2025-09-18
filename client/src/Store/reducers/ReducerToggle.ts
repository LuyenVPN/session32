const initialState = {
  mode: false 
};

export const reducerToggle = (state = initialState, action) => {
  switch (action.type) {
    case "Light":
      return { ...state, mode: false }; 
    case "Dark":
      return { ...state, mode: true }; 
    default:
      return state;
  }
};
