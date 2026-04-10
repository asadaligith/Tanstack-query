
import './App.css'

function App() {
  const allProducts = () => {
    const res = axios.get('https://dummyjson.com/products')
    return res.data

  }

  const { data, isLoading, isError } = useQuery({ queryKey: ['products'], queryFn: allProducts })


  return (
    <>

    </>
  )
}

export default App
