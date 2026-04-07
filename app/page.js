export default function Home() {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Home page</h1>
          <h4 className="text-2xl font-bold">Wellcome to Home</h4>

        <a href="/login">
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
            Login
          </button>
        </a>
      </div>
    </div>
  );
}