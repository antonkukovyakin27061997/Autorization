import React from 'react'
import './Register.css'
const Register = () => {
    return (
        <div>
            <h2>Страница регистрации</h2>
            <form className='registerblock'>
                <div className='registerdesing'>
                <label htmlFor="">Имя пользователя</label>
                <input type="text" placeholder='Имя пользователя' />
                </div>
                <div className='registerdesing'>
                    <label htmlFor="">Пароль</label>
                    <input type="text" placeholder='Пароль'/>
                </div>
                <div className='registerdesing'>
                    <label htmlFor="">Подтверждение пароля</label>
                    <input type="text" placeholder='Подтверждение пароля' />
                </div>
                <div className='registerdesing'>
                    <label htmlFor="">Email</label>
                    <input type="text" placeholder='Email' />
                </div>
                <button>Зарегистрироваться</button>
            </form>
            <div>
                <p>У вас уже есть аккаунт?<a href="">Войти?</a></p>
            </div>
        </div>
    )
}

export default Register