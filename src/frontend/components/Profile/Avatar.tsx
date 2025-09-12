export default function Avatar() {
  return (
    <div className="flex items-center gap-4">
      <label htmlFor="avatar">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          data-slot="icon"
          aria-hidden="true"
          className="size-24 text-gray-300"
        >
          <path
            d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
            clipRule="evenodd"
            fillRule="evenodd"
          />
        </svg>
        <input id="avatar" type="file" name="file-upload" className="sr-only" />
      </label>
      <div className="space-y-2">
        <div className="text-base font-medium text-gray-900 ">
          Profile Photo
        </div>
        <div className="text-sm text-gray-500">
          Upload a professional photo (optional)
        </div>
      </div>
    </div>
  );
}
