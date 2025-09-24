import {
  ActionDispatch,
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import { SkillType } from "../types/ProfileTypes";
import { deleteSkill, getSkills, saveSkills } from "../idb/idb";

export type SkillsContextType =
  | {
      skills: SkillType[];
      dispatch: ActionDispatch<[action: SkillAction]>;
      resetSkills: () => void;
    }
  | undefined;

export enum SkillActionTypes {
  Add = "Add",
  Remove = "Remove",
  Reset = "Reset",
}

export type SkillAction =
  | {
      type: SkillActionTypes.Add;
      skill: SkillType;
    }
  | {
      type: SkillActionTypes.Remove;
      id: string;
    }
  | {
      type: SkillActionTypes.Reset;
    };

const skillsReducer = (state: SkillType[], action: SkillAction) => {
  switch (action.type) {
    case SkillActionTypes.Add: {
      const existingSkill = state.find(
        (skill) => skill.name.toLowerCase() === action.skill.name.toLowerCase()
      );
      if (existingSkill) {
        return state;
      }
      return [...state, action.skill];
    }
    case SkillActionTypes.Remove: {
      deleteSkill(action.id);
      return [...state.filter((skill) => skill.id !== action.id)];
    }
    case SkillActionTypes.Reset: {
      return [];
    }
    default:
      return state;
  }
};
const SkillsContext = createContext<SkillsContextType>(undefined);

export default function SkillsProvider({ children }: { children: ReactNode }) {
  const [skills, dispatch] = useReducer(skillsReducer, []);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const getData = async () => {
      const skillsData = await getSkills();

      if (skillsData.length > 0) {
        skillsData.forEach((skill) =>
          dispatch({
            type: SkillActionTypes.Add,
            skill: skill,
          })
        );
      }
    };

    getData();
  }, []);

  useEffect(() => {
    if (skills.length >= 0) {
      saveSkills(skills);
    }
  }, [skills]);

  const resetSkills = () => {
    dispatch({ type: SkillActionTypes.Reset });
  };

  return (
    <SkillsContext.Provider value={{ skills, dispatch, resetSkills }}>
      {children}
    </SkillsContext.Provider>
  );
}

export function useSkills() {
  const ctx = useContext(SkillsContext);
  if (!ctx) {
    throw new Error("useSkills must be used inside SkillsProvider");
  }
  return ctx;
}
