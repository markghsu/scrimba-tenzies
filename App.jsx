import Die from "./components/Die"
import React from "react"

const NUMDICE = 10
        
export default function App() {
    
    const [dice,setDice] = React.useState(generateAllNewDice(NUMDICE))
        
    function generateAllNewDice(len) {
        if(!Number.isInteger(len) || len <= 0) return []
        const dice = [];
        return new Array(len).fill(0).map((e,ind) => ({
                num: Math.ceil(Math.random() * 6),
                locked: false,
                id: ind
            }))
    }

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

    function reroll() {
        console.log("rerolling...")
        setDice((prev) => (prev.map((e) => ({
                ...e,
                num: e.locked ? e.num : Math.ceil(Math.random() * 6)
            }))))
    }

    const display = dice.map((ele) => (
        <Die key={ele.id} {...ele} 
            toggleDie={() => {
                toggle(ele.id)
            }}
        />))

    return <main>
                <section className="dice-container">
                    {display}
                </section>
                <button className="reroll-btn" onClick={reroll}>Reroll</button>
            </main>
}