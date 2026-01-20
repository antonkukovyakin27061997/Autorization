import React from "react"

const Home = ({user}) => {
  return (
   <div>
      <h1>Главная</h1>
        {user ? (
            <div>
                <h3>Вы авторизированы</h3>
                <p>Имя {user.usernamename}</p>
                <p>Email {user.email}</p>
            </div>
        ) : ( 
            <p>Войдите или зарегистрируйтесь</p>
        )}
   </div>
  )
}

export default Home