function Header() {
    return(
        <div className="header">
            <header>
                <nav className="site-navigation">
                    <a href="https://www.mercedes-benz.com/en/"><img src="/mercedeslogo.png" height={45}></img></a>
                    <a href="#special" className="nav__link">ОСОБАЯ СЕРИЯ</a>
                    <a href="#" className="nav__link">ГДЕ КУПИТЬ</a>
                    <a href="#" className="nav__link">ИСТОРИЯ ЦВЕТА</a>
                    <a href="#" className="nav__link">О НАС</a>
                </nav>
            </header>
        </div>
    )
}

export default Header