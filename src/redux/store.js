import { configureStore } from "@reduxjs/toolkit";
import destinationReducer from "../slices/destinationSlice";
import authReducer from "../slices/AuthSlice";
import tripReducer from "../slices/tripSlice";
import facilityReducer from "../slices/facilitySlice";
import BookingReducer from "../slices/BookingSlice";
import GlobalSettingReducer from "../slices/GlobalSettingSlice";
import profileReducer from "../slices/profileSlice";
import usersReducer from "../slices/usersSlice";
import exchangeReducer from "../slices/exchangeSlice";
import transferImageReducer from "../slices/transferImageSlice";
import priceDetailsReducer from "../slices/priceDetailsSlice";
export const store = configureStore({
  reducer: {
    destinations: destinationReducer,
    auth: authReducer,
    trips: tripReducer,
    facility: facilityReducer,
    booking: BookingReducer,
    GlobalSetting: GlobalSettingReducer,
    exchange: exchangeReducer,
    users: usersReducer,
    profile: profileReducer,
    transferImage: transferImageReducer,
    priceDetails: priceDetailsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
