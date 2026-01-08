import { useReducer, useEffect } from "react";
import { CRMContext } from "./CRMContext";

const initialState = {
  contacts: [],
  deals: []
};

function crmReducer(state, action) {
  switch (action.type) {
    case "LOAD_DATA":
      return action.payload;

    case "ADD_CONTACT":
      return { ...state, contacts: [...state.contacts, action.payload] };

    case "ADD_DEAL":
      return { ...state, deals: [...state.deals, action.payload] };

    case "MOVE_DEAL":
      return {
        ...state,
        deals: state.deals.map(d =>
          d.id === action.payload.id
            ? { ...d, stage: action.payload.stage }
            : d
        )
      };

    default:
      return state;
  }
}

export default function CRMProvider({ children }) {
  const [state, dispatch] = useReducer(crmReducer, initialState);

  useEffect(() => {
    const stored = localStorage.getItem("crm-data");
    if (stored) {
      dispatch({ type: "LOAD_DATA", payload: JSON.parse(stored) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("crm-data", JSON.stringify(state));
  }, [state]);

  return (
    <CRMContext.Provider value={{ state, dispatch }}>
      {children}
    </CRMContext.Provider>
  );
}
