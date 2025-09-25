"use client";
import { v4 as uuidv4 } from "uuid";
import { SkillBadge } from "@/stories/components/SkillBadge/SkillBadge";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import Link from "next/link";
import {
  useSkills,
  SkillActionTypes,
} from "@/frontend/providers/SkillsProvider";
import { Input } from "@/stories/components/Input/Input";
import { FormEvent } from "react";

export default function Skills() {
  const { skills, dispatch } = useSkills();

  const deleteSkill = (id: string) => {
    dispatch({
      type: SkillActionTypes.Remove,
      id: id,
    });
  };

  const addSkill = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const skill = formData.get("skill") as string;

    if (skill && skill.trim()) {
      dispatch({
        type: SkillActionTypes.Add,
        skill: {
          id: uuidv4(),
          name: skill.trim(),
        },
      });
      e.currentTarget.reset();
    }
  };

  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Skills & Expertise"
        subtitle="Showcase your technical skills and professional expertise to potential employers"
      />
      <form onSubmit={(e) => addSkill(e)}>
        <Input
          id="skill"
          name="skill"
          helperText="Type a skill and press enter"
          label="Add Skill"
        />
      </form>
      <div className="flex gap-3 flex-wrap">
        {skills.length > 0 ? (
          skills.map((skill) => (
            <SkillBadge
              key={skill.id}
              removable={true}
              label={skill.name}
              onRemove={() => deleteSkill(skill.id)}
            />
          ))
        ) : (
          <p className="text-gray-500 text-sm">
            No skills added yet. Add some skills to get started!
          </p>
        )}
      </div>
      <section className="pt-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          <Button variant="secondary" className="sm:w-40 w-full">
            <Link href="/profile/education">Back</Link>
          </Button>
          <Button rightArrowIcon={true} className="sm:w-40 w-full">
            Download CV
          </Button>
        </div>
      </section>
    </div>
  );
}
