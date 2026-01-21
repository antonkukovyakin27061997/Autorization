import React from "react"

const Home = ({user}) => {
  return (
   <div>
      <h1>Главная</h1>
        <p>Добро пожаловать</p>
        <ul>
            <li><Link to='/login'>Войти в систему</Link></li>
            <li><Link to='/register'>Зарегистрироваться</Link></li>
        </ul>
   </div>
  )
}

export default Home