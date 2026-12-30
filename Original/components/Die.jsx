export default function Die(props) {
    return <button onClick={props.toggleDie} className={props.locked?"die locked":"die"}>{props.num}</button>
}