import React from 'react';
import { createRoot } from 'react-dom/client';
import { useForm } from 'react-hook-form';

function App() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const sendData = (data) => {
    console.log(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(sendData)}>
        <h1>Регистрация</h1>
        
        <div >
          <input style={{width:'200px',height:'40px',fontSize:'20px',marginBottom:"10px"}} 
            {...register("name", { required: true })} 
            placeholder="Имя" 
          />
          {errors.name && <p style={{color:"red",margin:'0px 0px 10px 0px'}}>Заполните имя</p>}
        </div>

        <div>
          <input style={{width:'200px',height:'40px',fontSize:'20px',marginBottom:"10px"}}
            {...register("email", { required: true })} 
            placeholder="Email" 
          />
          {errors.email && <p  style={{color:"red",margin:'0px 0px 10px 0px'}}>Заполните почту</p>}
        </div>

        <div>
          <input style={{width:'200px',height:'40px',fontSize:'20px',marginBottom:"10px"}}
            type="password"
            {...register("password", { required: true, minLength: 6 })} 
            placeholder="Пароль" 
          />
          {errors.password && <p  style={{color:"red",margin:'0px 0px 10px 0px'}}>Минимум 6 знаков</p>}
        </div>

        <button style={{width:'75px', height:'30px',borderRadius:'5px',backgroundColor:'lightgreen'}} type="submit">Готово</button>
      </form>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
