import Die from "./components/Die"
import React from "react"

const input = Array(10).fill(0).map((ele,ind) => ({
        num: Math.ceil(Math.random() * 5),
        locked: false,
        id: ind
        }));
        
export default function App() {
    
    const [dice,setDice] = React.useState(input)
        
        console.log(dice)
    function toggle(id) {
        setDice(prev => prev.map((ele) => (
            ele.id !== id?
            ele:
            {
                ...ele,
                locked: !ele.locked
            }
        )))
    }
    const display = dice.map((ele) => (<Die key={ele.id} {...ele} toggleDie={() => {toggle(ele.id)}} />))
    return <main>{display}</main>
}