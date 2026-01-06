import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [prod, setProd] = useState([])
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  /*
  useEffect(() => {
    const ftprod = async () => {
      const rsp = await fetch("https://jsonplaceholder.typicode.com/posts");
      const res = await rsp.json();
      setprod(res)
    };
    ftprod()
  }, []);*/

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((rsp) => rsp.json())
      .then((res) => {
        console.log(res.products);
        setProd(res.products);
        const uniqueCategories = [
          ...new Set(res.products.map(item => item.category))
        ];
        setCategories(uniqueCategories);
        console.log(uniqueCategories);
      })
      .catch((err) => {
        console.error("Error fetching prod:", err)
      })
  }, [])

  useEffect(() => {
    console.log(prod)
  }, [prod]);

  return (
    <>
      <h1>hello By Promise</h1>
      {categories.length > 0 && (
        <select onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="">Select Category</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      )}
      {prod && prod
        .filter(item =>
          selectedCategory === "" || item.category === selectedCategory
        ).map((item) => (
          <div key={item.id}>
            <h2>{item.title}</h2>
            <p>{item.category}</p>
            <p>{item.price}</p>
          </div>
        ))}
    </>
  )
}

export default App
