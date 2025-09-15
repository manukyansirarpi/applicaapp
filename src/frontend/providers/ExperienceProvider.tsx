import {
  ActionDispatch,
  createContext,
  ReactNode,
  useContext,
  useReducer,
} from "react";
import { ExperienceType } from "../types/ProfileTypes";

type experienceContextType =
  | {
      experiencedata: ExperienceType[];
      dispatch: ActionDispatch<[action: ExperienceAction]>;
    }
  | undefined;

export enum ExperienceActionTypes {
  Add = "Add",
  Remove = "Remove",
  Update = "Update",
}

type ExperienceAction =
  | {
      type: ExperienceActionTypes.Add | ExperienceActionTypes.Update;
      experience: ExperienceType;
    }
  | {
      type: ExperienceActionTypes.Remove;
      id: string;
    };

const experienceReducer = (
  state: ExperienceType[],
  action: ExperienceAction
) => {
  switch (action.type) {
    case ExperienceActionTypes.Add: {
      return [...state, action.experience];
    }
    case ExperienceActionTypes.Remove: {
      return [...state.filter((e) => e.id !== action.id)];
    }
    case ExperienceActionTypes.Update: {
      return [
        ...state.map((ex) => {
          return ex.id == action.experience.id ? action.experience : ex;
        }),
      ];
    }
    default:
      return state;
  }
};

const ExperienceContext = createContext<experienceContextType>(undefined);

export default function ExperienceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [experiencedata, dispatch] = useReducer(experienceReducer, []);
  return (
    <ExperienceContext.Provider value={{ experiencedata, dispatch }}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx)
    throw new Error(
      "ExperienceContext must be used only inside ExperienceProvider"
    );

  return ctx;
}
