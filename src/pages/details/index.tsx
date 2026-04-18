import { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router"
import { useParams } from "react-router"
import { Link } from "react-router"

import { api } from "../../services/api"
import type { ProductProps } from "../home"
import { BsCartPlus } from "react-icons/bs"
import { CartContext } from "../../contexts/CartContext"
import toast from "react-hot-toast"
import { ImOpt } from "react-icons/im"

export function Details() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState<ProductProps>()
    const { addItemCart } = useContext(CartContext);
    
    useEffect(() => {
      async function getProduct(){
      try {
        const response = await api.get(`/products/${id}`)
         setItem(response.data)
      } catch (error) {
        console.log(error)
        navigate("/")
      }
      }

      getProduct()
    }, [id])

    function handleAddItem(product: ProductProps){
    toast.success("Produto adicionado no carrinho")
    addItemCart(product)
    }
    
    return (
        <div>
            <main className="w-full max-w-7xl px-4 mx-auto my-6">
                {item && (
                    <section className="w-full">
                        <div className="flex flex-col lg:flex-row">
                          <img 
                          src={item.cover} 
                          alt={item.title}
                          className="flex-1 w-full max-h-72 object-contain"
                          />
                        

                        <div className="flex-1">
                         <p className="font-bold text-2xl mt-4 mb-2">{item.title}</p>
                         <p className="">{item.description}</p>
                         <strong className="text-zinc-700/90 text-xl">
                           {item.price.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                           })}
                         </strong>
                         <Link to="/cart">
                         <button className="bg-zinc-900 p-1 rounded ml-3" onClick={() => handleAddItem(item)}>
                          <BsCartPlus size={20} color="#FFF"  />
                         </button>
                        </Link>
                        </div>
                    </div>
                    </section>
                )}
            </main>
        </div>
    )
}