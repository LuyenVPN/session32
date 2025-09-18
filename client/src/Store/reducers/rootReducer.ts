import { combineReducers } from "redux";
import { reducerCounter } from "./ReduxcerCounter";
import { reducerStudents } from "./ReducerStudent";
import { reducerProfile } from "./ReducerProfile";
import { reducerListUser } from "./ReducersListUser";
import { reducerRandomNumbers } from "./ReducersRandomNumber";
import { reducerChangeState } from "./ReducerChangeState";
import { reducerToggle } from "./ReducerToggle";
import { reducerUser } from "./ReducerUser";



export const rootReducer=combineReducers({
    counter: reducerCounter,
    students: reducerStudents,
    profile: reducerProfile,
    listUser: reducerListUser,
    randomNumbers: reducerRandomNumbers,
    company:reducerChangeState,
    toggleMode: reducerToggle,
    user: reducerUser,
})