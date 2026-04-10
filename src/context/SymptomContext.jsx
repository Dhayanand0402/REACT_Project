import React, { createContext, useReducer, useContext } from 'react';

// Initial State
const initialState = {
    symptoms: [],
    results: [],
    isLoading: false,
    error: null,
};

// Actions
export const SET_SYMPTOMS = 'SET_SYMPTOMS';
export const SET_RESULTS = 'SET_RESULTS';
export const SET_LOADING = 'SET_LOADING';
export const SET_ERROR = 'SET_ERROR';

// Reducer function
const symptomReducer = (state, action) => {
    switch (action.type) {
        case SET_SYMPTOMS:
            return { ...state, symptoms: action.payload };
        case SET_RESULTS:
            return { ...state, results: action.payload, isLoading: false, error: null };
        case SET_LOADING:
            return { ...state, isLoading: action.payload };
        case SET_ERROR:
            return { ...state, error: action.payload, isLoading: false };
        default:
            return state;
    }
};

// Context
const SymptomContext = createContext();

// Provider Component
export const SymptomProvider = ({ children }) => {
    const [state, dispatch] = useReducer(symptomReducer, initialState);

    return (
        <SymptomContext.Provider value={{ state, dispatch }}>
            {children}
        </SymptomContext.Provider>
    );
};

// Custom Hook
export const useSymptomContext = () => {
    return useContext(SymptomContext);
};
