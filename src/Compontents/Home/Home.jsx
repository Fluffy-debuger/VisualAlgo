import React from "react";

const features = [
  {
    icon: "src/Compontents/Home/sorting.png",
    title: "Sorting Visualizer",
    desc: "Watch how algorithms sort numbers step-by-step with comparisons and swaps."
  },
  {
    icon: "src/Compontents/Home/searching.png",
    title: "Search Algorithms",
    desc: "Understand how Linear and Binary Search work with clear visual cues."
  },
  {
    icon: "src/Compontents/Home/graphicon.png",
    title: "Graph Traversal",
    desc: "Explore BFS and DFS visually with node/edge highlights and queue/stack tracking."
  }
];

export default function HomeApp() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      <section className="text-center mt-20 px-4">
        <h2 className="text-4xl font-extrabold mb-4">Learn Algorithms Visually</h2>
        <p className="text-lg text-gray-600 max-w-xl mx-auto mb-6">
          Dive into interactive visualizations of sorting, searching, and graph algorithms.
        </p>
        <div className="space-x-4">
          <a href="/bubble" className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">Explore Sorting</a>
          <a href="/linear" className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">Explore Searching</a>
          <a href="/BFS" className="px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700">Explore Graphs</a>
        </div>
      </section>


      <section className="mt-24 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ icon, title, desc }) => (
            <div key={title} className="border rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-2">{<img width='50px' height='50px' src={icon} alt="icon"/>}</div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
