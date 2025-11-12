import { SplineSceneBasic } from './SplineSceneBasic';

export function SplineDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Spline 3D Integration Demo
          </h1>
          <p className="text-xl text-gray-400">
            Interactive 3D scenes powered by Spline and React
          </p>
        </div>

        <SplineSceneBasic />

        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1">✓</span>
              <span>Lazy loading with Suspense for optimal performance</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1">✓</span>
              <span>Animated spotlight effect for visual interest</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1">✓</span>
              <span>Responsive design with Tailwind CSS</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1">✓</span>
              <span>TypeScript for type safety</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-400 mt-1">✓</span>
              <span>Easy to customize and extend</span>
            </li>
          </ul>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Usage</h2>
          <pre className="bg-black/50 text-green-400 p-4 rounded-lg overflow-x-auto">
            <code>{`import { SplineScene } from "@/components/ui/splite";

function MyComponent() {
  return (
    <SplineScene
      scene="https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode"
      className="w-full h-[600px]"
    />
  );
}`}</code>
          </pre>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Components Installed</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-black/30 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-2">SplineScene</h3>
              <p className="text-gray-400 text-sm">Main 3D scene component with lazy loading</p>
            </div>
            <div className="bg-black/30 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-2">Spotlight</h3>
              <p className="text-gray-400 text-sm">Animated spotlight effect for backgrounds</p>
            </div>
            <div className="bg-black/30 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-2">Card</h3>
              <p className="text-gray-400 text-sm">Shadcn UI card components for layouts</p>
            </div>
            <div className="bg-black/30 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-2">Utils</h3>
              <p className="text-gray-400 text-sm">Tailwind utility functions (cn)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
