import { createSlice } from '@reduxjs/toolkit';
import { TypedAction } from 'renderer/redux/store';
import { AddonAndTrackLatestVersionNamesState } from 'renderer/redux/types';
import { ReleaseInfo } from 'renderer/utils/AddonData';

const initialState: AddonAndTrackLatestVersionNamesState = {};

export const latestVersionNamesSlice = createSlice({
  name: 'latestVersionNames',
  initialState,
  reducers: {
    setAddonAndTrackLatestReleaseInfo: (
      state,
      action: TypedAction<{ addonKey: string; trackKey: string; info: ReleaseInfo }>,
    ) => {
      if (!state[action.payload.addonKey]) {
        state[action.payload.addonKey] = {};
      }

      state[action.payload.addonKey][action.payload.trackKey] = action.payload.info;
    },
    setAddonAndTrackReleaseInfoUnavailable: (state, action: TypedAction<{ addonKey: string; trackKey: string }>) => {
      if (!state[action.payload.addonKey]) {
        state[action.payload.addonKey] = {};
      }

      // Keep the info of an earlier successful check
      state[action.payload.addonKey][action.payload.trackKey] ??= null;
    },
  },
});

export const { setAddonAndTrackLatestReleaseInfo, setAddonAndTrackReleaseInfoUnavailable } =
  latestVersionNamesSlice.actions;
export default latestVersionNamesSlice.reducer;
