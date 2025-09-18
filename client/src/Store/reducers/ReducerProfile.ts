const initialState = {
      id: 1,
      userName: "Nguyen Van Nam",
      gender: "Nam",
      dateBirth: "20/03/2023",
      address:"Thanh Xuan"
}
export const reducerProfile = (state=initialState,action) => {
  switch (action.type) {
    default:
      return state;
  }
};
