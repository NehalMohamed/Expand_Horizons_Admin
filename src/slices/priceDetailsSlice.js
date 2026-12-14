import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

// Get price details for a trip
export const GetTrip_PricesDetails = createAsyncThunk(
  "priceDetails/GetTrip_PricesDetails",
  async (trip_id, { rejectWithValue }) => {
    try {
      const response = await api.post(
        `/TravelAdmin/GetTrip_PricesDetails?trip_id=` + trip_id,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// Save / delete price detail (isDelete = true for delete)
export const SavePriceDetails = createAsyncThunk(
  "priceDetails/SavePriceDetails",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post(`/TravelAdmin/SavePriceDetails`, formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

const priceDetailsSlice = createSlice({
  name: "priceDetails",
  initialState: { loading: false, error: null, PriceDetailsList: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetTrip_PricesDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetTrip_PricesDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.PriceDetailsList = action.payload;
      })
      .addCase(GetTrip_PricesDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(SavePriceDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(SavePriceDetails.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(SavePriceDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default priceDetailsSlice.reducer;
