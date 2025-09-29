import { Button } from "@/stories/components/Button/Button";
import { useState } from "react";
import Resume from "./Resume";

export default function PreviewButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="sm:w-40 w-full block lg:hidden">
      <Button
        variant="primary"
        size="sm"
        className="sm:w-40 w-full"
        onClick={() => setIsOpen(true)}
      >
        Preview
      </Button>
      <div
        className={`${
          isOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden w-9/10 h-full fixed  md:w-4/6 bg-white top-0 right-0 flex flex-col transform transition-transform duration-300 ease-in-out z-50 shadow-2xl`}
      >
        <div className="flex-1 overflow-y-auto bg-foreground">
          <div className="bg-foreground p-8 min-h-[calc(100vh-10rem)] h-full  @container ">
            <Resume />
          </div>
        </div>
      </div>
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 backdrop-blur-sm bg-gray-950/20 dark:bg-gray-50/20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
