import { recipes } from '@/data/recipes';
import Image from 'next/image';
import Link from 'next/link';

export default function RecipePage({ recipe }) {
    if (!recipe) return <p>Recipe not found!</p>;

    return (
        <div className="p-4 min-h-screen bg-gray-100">
            <Link href="/" className="text-blue-500 mb-4 inline-block">← Back to Home</Link>

            <div className="bg-white rounded-lg shadow-md overflow-hidden ">
                <div className="relative w-full h-[700px]">
                    <Image
                        src={recipe.image}
                        alt={recipe.title}
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </div>
                <div className="p-4">
                    <h1 className="text-2xl font-bold mb-2">{recipe.title}</h1>
                    <p className="text-gray-600 mb-4">{recipe.category}</p>
                    <p className="mb-4">{recipe.description}</p>

                    <h2 className="font-semibold mb-2">Ingredients:</h2>
                    <ul className="list-disc list-inside mb-4">
                        {recipe.ingredients.map((ing, i) => (
                            <li key={i}>{ing}</li>
                        ))}
                    </ul>

                    <h2 className="font-semibold mb-2">Steps:</h2>
                    <ol className="list-decimal list-inside">
                        {recipe.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}

export async function getStaticPaths() {
    const paths = recipes.map((r) => ({ params: { id: r.id } }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const recipe = recipes.find((r) => r.id === params.id);
    return { props: { recipe } };
}
