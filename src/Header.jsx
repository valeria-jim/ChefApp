import ChefImage from "./assets/chef-claude-icon.png"

export default function Header() {
    return (

        <header className="header-banner">
            <img src={ChefImage} alt="Picture of a robot with a chef hat"/>
            <h1>Chef Claude</h1>
        </header>
    )
}