const initialState = {
  users: [
    {
      id: 1,
      name: "Ngoc",
    },
    {
      id: 2,
      name: "Trang",
    },
    {
      id: 3,
      name: "Nhi",
    },
  ],
};
export const reducerStudents = (state = initialState, action: any) => {
  switch (action.type) {
    case "ADD":
      return state;
    case "EDIT":
      return state;
    case "DELETE":
      return state;
    default:
      return state;
  }
};
