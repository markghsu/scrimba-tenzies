import Die from "./components/Die"
import React from "react"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

const NUMDICE = 10
        
export default function App() {
    
    const [dice,setDice] = React.useState(generateAllNewDice(NUMDICE))
        
    function generateAllNewDice(len) {
        if(!Number.isInteger(len) || len <= 0) return []
        const dice = [];
        return new Array(len).fill(0).map(() => ({
                num: Math.ceil(Math.random() * 6),
                locked: false,
                id: nanoid()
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
        if(gameWon) {
            setDice(generateAllNewDice(NUMDICE))
        }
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

    const gameWon = dice.every(die => die.locked) &&
        dice.every(die => die.num === dice[0].num)

    return <main>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">{gameWon ? "Roll until all dice are the same. Click each die to freeze it at its current value between rolls." : "You Won!"}</p>
                <section className="dice-container">
                    {display}
                </section>
                <button className="reroll-btn" onClick={reroll}>{gameWon ? "New Game" : "Roll"}</button>
                {gameWon && <Confetti />}
            </main>
}