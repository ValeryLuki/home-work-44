import { createSlice } from "@reduxjs/toolkit";

const formSlice = createSlice({
  name: "form",
  initialState: {
    name: "",  
    input: ""   
  },
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setInput: (state, action) => {
      state.input = action.payload;
    }
  }
});

export const { setName, setInput } = formSlice.actions;
export default formSlice.reducer;
