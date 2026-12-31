import type { JSX } from "react"

interface DieProps {
    num: number
    locked: boolean
    toggleDie: () => void
}

export default function Die(props : DieProps) : JSX.Element {
    return <button 
            onClick={ props.toggleDie }
            className={ props.locked?"die locked":"die" }>
                { props.num }
            </button>
}