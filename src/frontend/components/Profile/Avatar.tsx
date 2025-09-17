export default function Avatar() {
  return (
    <div className="flex items-center gap-6">
      <label
        htmlFor="avatar"
        className="group cursor-pointer transition-all duration-200 hover:scale-105 focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2 rounded-full"
      >
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            data-slot="icon"
            aria-hidden="true"
            className="size-20 sm:size-24 text-gray-300 group-hover:text-gray-400 transition-colors duration-200"
          >
            <path
              d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              clipRule="evenodd"
              fillRule="evenodd"
            />
          </svg>
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-gray-300 group-hover:border-gray-400 transition-colors duration-200"></div>
        </div>
        <input
          id="avatar"
          type="file"
          name="file-upload"
          accept="image/*"
          className="sr-only"
          aria-label="Upload profile photo"
        />
      </label>
      <div className="space-y-1">
        <div className="text-label font-medium text-gray-900">
          Profile Photo
        </div>
        <div className="text-meta text-gray-600">
          Upload a professional photo (optional)
        </div>
        <div className="text-caption text-gray-500">
          Recommended: 400x400px, JPG or PNG
        </div>
      </div>
    </div>
  );
}
