import React, { useState } from 'react'
import './Register.css'
import { useNavigate,Link } from 'react-router-dom'
const Register = () => {
    const navigate = useNavigate();
    const [form,setForm] = useState({
        username:"",
        password:"",
        email:""
    }

    );
    const handleSubmiit = (e) => {
        e.preventDefault();
        alert('Пользователь успешно зарегистрирован')
        navigate('/profile');
    }

    return (
        <div className='autorization'>
            <div className='pageregistration'>
                <h2>Страница регистрации</h2>
            </div>
            <form className='registerblock' onSubmit={handleSubmiit}>
                <div className='registerdesing'>
                <label htmlFor="">Имя пользователя</label>
                <input 
                value={form.username}
                onChange={(e) => setForm({...form,username:e.target.value})}
                 placeholder='Имя пользователя'/>
                </div>
                <div className='registerdesing'>
                    <label htmlFor="">Пароль</label>
                    <input
                    value={form.password}
                    onChange={(e) => setForm({...form,password:e.target.value})}
                    placeholder='Пароль'/>
                </div>
                {/* <div className='registerdesing'>
                    <label htmlFor="">Подтверждение пароля</label>
                    <input type="text" placeholder='Подтверждение пароля' />
                </div> */}
                <div className='registerdesing'>
                    <label htmlFor="">Email</label>
                    <input
                    value={form.email}
                    onChange={(e) => setForm({...form,email:e.target.value})}
                    placeholder='Email' />
                </div>
                <div className='registration'>
                <button type='submit'>Зарегистрироваться</button>
                </div>
            </form>
            <div>
                <p>У вас уже есть аккаунт?<a href="">Войти?</a></p>
            </div>
        </div>
    )
}

export default Register