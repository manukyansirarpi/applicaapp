import {
  ActionDispatch,
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import { ExperienceType } from "../types/ProfileTypes";
import {
  deleteEducation,
  deleteExperience,
  getExperiences,
  saveExperiences,
} from "../idb/idb";

type experienceContextType =
  | {
      experiences: ExperienceType[];
      dispatch: ActionDispatch<[action: ExperienceAction]>;
      resetExperiences: () => void;
    }
  | undefined;

export enum ExperienceActionTypes {
  Add = "Add",
  Remove = "Remove",
  Update = "Update",
  Reset = "Reset",
}

type ExperienceAction =
  | {
      type: ExperienceActionTypes.Add | ExperienceActionTypes.Update;
      experience: ExperienceType;
    }
  | {
      type: ExperienceActionTypes.Remove;
      id: string;
    }
  | {
      type: ExperienceActionTypes.Reset;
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
      deleteExperience(action.id);
      return [...state.filter((e) => e.id !== action.id)];
    }
    case ExperienceActionTypes.Update: {
      return [
        ...state.map((ex) => {
          return ex.id == action.experience.id ? action.experience : ex;
        }),
      ];
    }
    case ExperienceActionTypes.Reset: {
      return [];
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
  const [experiences, dispatch] = useReducer(experienceReducer, []);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const getData = async () => {
      const experiencesData = await getExperiences();

      if (experiencesData.length > 0) {
        experiencesData.forEach((experience) =>
          dispatch({
            type: ExperienceActionTypes.Add,
            experience: experience,
          })
        );
      }
    };

    getData();
  }, []);

  useEffect(() => {
    if (experiences.length > 0) {
      saveExperiences(experiences);
    }
  }, [experiences]);

  const resetExperiences = () => {
    dispatch({ type: ExperienceActionTypes.Reset });
  };

  return (
    <ExperienceContext.Provider
      value={{ experiences, dispatch, resetExperiences }}
    >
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
