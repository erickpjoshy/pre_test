const NotFoundPage = () => {
  return (
    <div className="container mx-auto py-40">
      <div className="h-80 flex justify-center">
        <img
          src="/assets/404/404webpage.webp"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex items-center justify-center mt-8">
        <a
          href="/"
          className="text-base font-semibold bg-primary text-white text-center px-6 py-2 rounded-lg"
        >
          Home
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
