const initialState = [
    {
      id: 1,
      userName: "Nguyen Van A",
      gender: "Nam",
      dateBirth: "20/11/2023",
      address:"Thanh Xuan, Ha Noi"
    },
    {
      id: 2,
      userName: "Nguyen Thi B",
      gender: "Nu",
      dateBirth: "20/11/2023",
      address:"Cau Giay, Ha Noi"
    }
]
export const reducerListUser = (state = initialState, action: any) => {
  switch (action.type) {
    default:
      return state;
  }
};
