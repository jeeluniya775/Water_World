import Image from "next/image";
import StaggeredMenu from "./components/StaggeredMenu";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <StaggeredMenu />

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-32 sm:px-6 lg:px-8 pt-24">
        <div className="w-full max-w-4xl">
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
                Welcome to STAY
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Experience an elegant staggered menu animation with smooth transitions and responsive design.
              </p>
            </div>

            <div className="pt-8">
              <p className="text-gray-700 dark:text-gray-200 mb-6">
                Click the menu button in the top right to explore our sections.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="p-6 sm:p-8 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Smooth Animations
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Staggered slide and fade effects powered by Framer Motion.
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Fully Responsive
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Works seamlessly on desktop and mobile devices.
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Interactive Hover
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Engaging hover effects on menu items with color transitions.
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Tailwind Styled
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Built with TailwindCSS for beautiful and maintainable styles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
