import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";
import session from "./session";
import usersReducer from "./user";
import questionsReducer from "./question";
import answersReducer from "./answer";
import reactionsReducer from "./reaction";
import searchReducer from "./search";

const rootReducer = combineReducers({
  session,
  usersReducer,
  questionsReducer,
  answersReducer,
  reactionsReducer,
  searchReducer,
});

let enhancer;

if (import.meta.env.PROD) {
  enhancer = applyMiddleware(thunk);
} else {
  // Dev only: Vite drops this branch from the production build.
  const { default: logger } = await import("redux-logger");
  const composeEnhancers =
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
  enhancer = composeEnhancers(applyMiddleware(thunk, logger));
}

const configureStore = (preloadedState) => {
  return createStore(rootReducer, preloadedState, enhancer);
};

export default configureStore;
