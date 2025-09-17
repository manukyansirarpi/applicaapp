export default function Avatar() {
  return (
    <div className="flex items-start gap-6 p-6 bg-card-background rounded-xl border border-gray-200">
      <label htmlFor="avatar" className="cursor-pointer group">
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            data-slot="icon"
            aria-hidden="true"
            className="size-20 text-gray-300 group-hover:text-gray-400 transition-colors duration-200"
          >
            <path
              d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              clipRule="evenodd"
              fillRule="evenodd"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
          </div>
        </div>
        <input
          id="avatar"
          type="file"
          name="file-upload"
          className="sr-only"
          accept="image/*"
        />
      </label>
      <div className="flex-1 space-y-2">
        <h3 className="text-label font-semibold text-gray-900">
          Profile Photo
        </h3>
        <p className="text-meta text-gray-600 leading-relaxed">
          Upload a professional photo to help employers recognize you.
          <span className="block mt-1 text-caption text-gray-500">
            Recommended: Square image, at least 400x400px, under 5MB
          </span>
        </p>
      </div>
    </div>
  );
}
