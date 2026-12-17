import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";
import adminProductsSlice from "./admin/products-slice";
import adminOrderSlice from "./admin/order-slice";
import adminCategorySlice from "./admin/category-slice";
import shopProductsSlice from "./shop/products-slice";
import shopCartSlice from "./shop/cart-slice";
import shopAddressSlice from "./shop/address-slice";
import shopOrderSlice from "./shop/order-slice";
import shopSearchSlice from "./shop/search-slice";
import shopReviewSlice from "./shop/review-slice";
import commonFeatureSlice from "./common-slice";
import quickOrderReducer from "./admin/quick-order-slice";
import managerSlice from "./manager-slice";
import usersSlice from "./admin/users-slice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersSlice,

    adminProducts: adminProductsSlice,
    adminOrder: adminOrderSlice,
    adminCategory: adminCategorySlice,
    manager: managerSlice,
    shopProducts: shopProductsSlice,
    shopCart: shopCartSlice,
    shopAddress: shopAddressSlice,
    shopOrder: shopOrderSlice,
    shopSearch: shopSearchSlice,
    shopReview: shopReviewSlice,
    adminQuickOrder: quickOrderReducer,
    commonFeature: commonFeatureSlice,
  },
});

export default store;
