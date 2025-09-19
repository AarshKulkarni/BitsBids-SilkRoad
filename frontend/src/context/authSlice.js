import { createSlice } from '@reduxjs/toolkit';

const initialUserState = {
    isLoggedIn: false
}

export const authSlice = createSlice({
    name: "Authentication",
    initialState: initialUserState,
    reducers: {
        setLoggedIn: (state, action) => {
            state.isLoggedIn = true;
        },
        logOut: (state, action) => {
            state.isLoggedIn = false;
        }
    }
})

export const { setLoggedIn, logOut } = authSlice.actions;
export default authSlice.reducer;