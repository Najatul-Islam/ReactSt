
import './App.css'
import Button from './Button'
import Heading from './Heading'

function App() {
 
  return (
    <>
<Heading className={"bg-blue-400"} text={"Welcome to ReactBasic world"}/>

   <Button className={"bg-blue-300"} btnTxt={"Click"}/>
   <Button className={"bg-cyan-500"} btnTxt={"Don't Click"}/>
   <Button className={"bg-emerald-300"} btnTxt={"View"}/>
   <Button className={"bg-fuchsia-400"} btnTxt={"ReView"}/>
    </>
  )
}

export default App
