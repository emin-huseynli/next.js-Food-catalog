import { recipes } from '@/data/recipes'
import React, { useState } from 'react'
import Image from "next/image"
import Link from 'next/link';

const Index = () => {
 const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    const matchCategory =
      selectedCategory === "All" || recipe.category === selectedCategory;
    const matchSearch =
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-amber-500">Food Catalog</h1>

      <div className="flex justify-center mb-4">
        <input
          type="text"
          placeholder="Search recipes..."
          className="p-2 rounded-lg border w-full max-w-md focus:outline-none focus:ring-2 focus:ring-amber-400" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex justify-center gap-4 mb-6">
        {["All", "Breakfast", "Lunch", "Dessert"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full border transition-colors duration-300
              ${
                selectedCategory === cat
                  ? "bg-amber-500 text-white"
                  : "bg-white text-gray-800 hover:bg-amber-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredRecipes.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
            <Link href={`/recipes/${item.id}`}>
              <div className="relative w-full h-48">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className='object-cover'
                />
              </div>
              <div className="p-4">

                <h2 className="text-lg font-bold mb-2">{item.title}</h2>

                <p className="text-gray-600">{item.category}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Index
