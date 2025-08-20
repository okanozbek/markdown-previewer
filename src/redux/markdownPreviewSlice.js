import { createSlice } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

// Reducers
const help = `Heading
=======

Sub-heading
-----------

### Another deeper heading

Paragraphs are separated
by a blank line.

Leave 2 spaces at the end of a line to do a
line break

Text attributes *italic*, **bold**,
\`monospace\`, ~~strikethrough~~ .

Shopping list:

  * apples
  * oranges
  * pears

Numbered list:

  1. apples
  2. oranges
  3. pears

The rain---not the reign---in
Spain.

 *[Okan Özbek](https://linkedin.com/in/okan-ozbek)*`;

const initialState = {
  textCurrent: '',
  textUser: '',
  textHelp: help,
  isShowingHelp: false,
};


export const markdownPreviewSlice = createSlice({
  name: "markdownPreview",
  initialState,
  reducers: {
    enterText: (state, action) => {
      state.textCurrent = action.payload;
      state.textUser = action.payload;
    },
    showHelp: (state) => {
      if (state.isShowingHelp) {
        state.textCurrent = state.textUser;
        state.isShowingHelp = false;
      } else {
        state.textCurrent = state.textHelp;
        state.isShowingHelp = true;
      }
    },
  },
});

export const useSelectText = () => useSelector((state) => state.markdownPreview.textCurrent);
export const useSelectUserText = () => useSelector((state) => state.markdownPreview.textUser);
export const useSelectHelp = () => useSelector((state) => state.markdownPreview.isShowingHelp);

export const { enterText, showHelp } = markdownPreviewSlice.actions;

export default markdownPreviewSlice.reducer;
