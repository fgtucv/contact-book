import { configureStore } from "@reduxjs/toolkit";

import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    REGISTER,
    PAUSE,
    PERSIST,
    PURGE,
} from "redux-persist";

import { notifications } from "./notifications.js";
import { authReducer } from "./auth/slice.js";
import { contactsReducer } from "./contacts/slice.js";
import { filtersReducer } from "./filters/slice.js";

const persistConfig = {
    key: 'root',
    whitelist: ['user', 'token', 'isLoggedIn'],
    migrate: async (state) => {
        if (!state) return state;

        const { user, token, isLoggedIn } = state;
        return { user, token, isLoggedIn };
    },
    storage: {
        getItem: (key) => Promise.resolve(localStorage.getItem(key)),
        setItem: (key, value) => Promise.resolve(localStorage.setItem(key, value)),
        removeItem: (key) => Promise.resolve(localStorage.removeItem(key)),
    },
};

const persistAuthReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
    reducer: {
        auth: persistAuthReducer,
        contacts: contactsReducer,
        filters: filtersReducer,
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck: {
                ignoreActions: [FLUSH, REGISTER, PAUSE, PERSIST, REHYDRATE, PURGE]
            }
        }).prepend(notifications.middleware),
});

export const persistor = persistStore(store);
