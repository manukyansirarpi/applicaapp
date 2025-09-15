import {
  ActionDispatch,
  createContext,
  ReactNode,
  useContext,
  useReducer,
} from "react";
import { EducationType } from "../types/ProfileTypes";

export type EducationContextType = {
  educationData: EducationType[];
  dispatch: ActionDispatch<[action: EducationAction]>;
};

const EducationContext = createContext<EducationContextType | undefined>(
  undefined
);

export enum EducationActionTypes {
  Add = "Add",
  Remove = "Remove",
  Update = "Update",
}

export type EducationAction =
  | {
      type: EducationActionTypes.Add | EducationActionTypes.Update;
      education: EducationType;
    }
  | {
      type: EducationActionTypes.Remove;
      id: string;
    };

const educationReducer = (state: EducationType[], action: EducationAction) => {
  switch (action.type) {
    case EducationActionTypes.Add: {
      return [...state, action.education];
    }
    case EducationActionTypes.Update: {
      return [
        ...state.map((ed) =>
          ed.id == action.education.id ? action.education : ed
        ),
      ];
    }
    case EducationActionTypes.Remove: {
      return [...state.filter((ed) => ed.id !== action.id)];
    }
    default:
      return state;
  }
};

export default function EducationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [educationData, dispatch] = useReducer(educationReducer, []);
  return (
    <EducationContext.Provider value={{ educationData, dispatch }}>
      {children}
    </EducationContext.Provider>
  );
}

export function useEducation() {
  const ctx = useContext(EducationContext);
  if (!ctx) {
    throw new Error(
      "Education Contect must be used only within EducationProvider"
    );
  }
  return ctx;
}
