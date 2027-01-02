import type { JSX } from "react"

export interface DieData {
    id: string
    num: number
    locked: boolean
}

interface DieProps extends Omit<DieData, "id"> {
    toggleDie: () => void
}

export default function Die(props : DieProps) : JSX.Element {
    return <button 
            onClick={ props.toggleDie }
            className={ props.locked?"die locked":"die" }>
                { props.num }
            </button>
}