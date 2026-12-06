import { useState } from "react";
import API from "../api";


function Home() {

    const [url, setUrl] = useState("");
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    async function scrapeRecipe() {

        setLoading(true);
        setError("");
        setRecipe(null);


        try {

            const response = await API.post(
                "/recipes/from-instagram",
                {
                    url,
                    userId: 1
                }
            );


            setRecipe(response.data.recipe);


        } catch(error) {

            console.error(error);

            setError(
                "Failed to extract recipe"
            );

        }


        setLoading(false);
    }


    return (

        <div>

            <h1>
                Instagram Recipe Saver
            </h1>


            <input
                type="text"
                placeholder="Paste Instagram Reel URL"
                value={url}
                onChange={(e)=>setUrl(e.target.value)}
            />


            <button 
                onClick={scrapeRecipe}
                disabled={loading}
            >

                {
                    loading 
                    ? "Extracting..."
                    : "Extract Recipe"
                }

            </button>



            {
                error && (

                    <p>
                        {error}
                    </p>

                )
            }



            {
                recipe && (

                    <div>

                        <h2>
                            Recipe
                        </h2>


                        <h3>
                            Ingredients
                        </h3>


                        <ul>

                            {
                                recipe.ingredients.map(
                                    (ingredient,index)=>(

                                        <li key={index}>
                                            {ingredient}
                                        </li>

                                    )
                                )
                            }

                        </ul>



                        <h3>
                            Instructions
                        </h3>


                        <ol>

                            {
                                recipe.instructions.map(
                                    (instruction,index)=>(

                                        <li key={index}>
                                            {instruction}
                                        </li>

                                    )
                                )
                            }

                        </ol>


                    </div>

                )
            }


        </div>

    );
}


export default Home;