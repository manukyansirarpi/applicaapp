import {
  ActionDispatch,
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import { EducationType } from "../types/ProfileTypes";
import { deleteEducation, getEducations, saveEducations } from "../idb/idb";

export type EducationContextType = {
  educations: EducationType[];
  dispatch: ActionDispatch<[action: EducationAction]>;
  resetEducations: () => void;
};

const EducationContext = createContext<EducationContextType | undefined>(
  undefined
);

export enum EducationActionTypes {
  Add = "Add",
  Remove = "Remove",
  Update = "Update",
  Reset = "Reset",
}

export type EducationAction =
  | {
      type: EducationActionTypes.Add | EducationActionTypes.Update;
      education: EducationType;
    }
  | {
      type: EducationActionTypes.Remove;
      id: string;
    }
  | {
      type: EducationActionTypes.Reset;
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
      deleteEducation(action.id);
      return [...state.filter((ed) => ed.id !== action.id)];
    }
    case EducationActionTypes.Reset: {
      return [];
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
  const [educations, dispatch] = useReducer(educationReducer, []);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const getData = async () => {
      const educationsData = await getEducations();

      if (educationsData.length > 0) {
        educationsData.forEach((education) =>
          dispatch({
            type: EducationActionTypes.Add,
            education: education,
          })
        );
      }
    };

    getData();
  }, []);

  useEffect(() => {
    if (educations.length >= 0) {
      saveEducations(educations);
    }
  }, [educations]);

  const resetEducations = () => {
    dispatch({ type: EducationActionTypes.Reset });
  };

  return (
    <EducationContext.Provider
      value={{ educations, dispatch, resetEducations }}
    >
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
