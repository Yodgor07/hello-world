import {diyora_asila} from "./data"
function App() {
  return (
    <div>
      <Cards 
      title={item.title}
      author={item.author}
      oldPrice={item.oldPrice}
      newPrice={item.newPrice}
      />
    </div>
  )
}
export default App;

export function Cards({title, author, newPrice, oldPrice }) {
  return (
    <div>
      <p>{title}</p>
    </div>
  )
}