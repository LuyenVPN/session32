const initialState = {
  email: "",
  password: "",
};

export const reducerUser = (state = initialState, action) => {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
};
