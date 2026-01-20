import { createSlice } from '@reduxjs/toolkit';
import { userList } from './Data';

const UserReducer = createSlice({
  name: 'users',
  initialState: userList,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);
    },
    updateUser: (state, action) => {
      const { id, name, email } = action.payload;
      const upaateData = state.find((user) => user.id === id);
      if (upaateData) {
        upaateData.name = name;
        upaateData.email = email;
      }
    },
    deleteUser: (state, action) => {
      const { id } = action.payload;
      const deleteuser = state.find((user) => user.id === id);
      if (deleteuser) {
        return state.filter((deleteitem) => deleteitem.id !== id);
      }
    },
  },
});

export const { addUser, updateUser, deleteUser } = UserReducer.actions;
export default UserReducer.reducer;
