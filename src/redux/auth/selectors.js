export const selectIsLoggedIn = state => state.auth.isLoggedIn;
export const selectUser = state => state.auth.user;
export const selectStatus = state => state.auth.status;
export const selectError = state => state.auth.error;
export const selectToken = state => state.auth.token;