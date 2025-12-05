

export default function Header(){

    return(
        <header className="header">
            <img src='/src/assets/catLogo.png' className="header-logo" alt="Cat Logo"></img>
            <span>Cat Manager</span>
            <nav >
                <ul className="nav-list">
                    <li className="nav-list-item">Princing</li>
                    <li className="nav-list-item">About</li>
                </ul>
            </nav>
        </header>
    )
}