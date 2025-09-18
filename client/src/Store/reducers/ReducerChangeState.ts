const initialState = "Rikkei Academy";

export const reducerChangeState = (state = initialState, action) => {
  switch (action.type) {
    case "CHANGE":
      return state === "Rikkei Academy" ? "RikkeiSoft" : "Rikkei Academy";
    default:
      return state;
  }
};
