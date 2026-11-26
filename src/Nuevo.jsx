import { useState } from "react"; //Hook

function Nuevo(){


     //Declarar estado y funcion de actualización 
    const[contador, setContador] = useState(0); //este es el estado
    
    //Aqui van otras funciones
    const sumar = () => {
        setContador(contador+1) // esto actualiza la variable del array de arriba: contador 
    };
    const restar = () => {
        setContador(contador-1) // esto actualiza la variable del array de arriba: contador 
    };

    return(
        <div>
            <h1>Contador de Franz Gabriel Quiroga Vera</h1>

            {/* Muestra el valor actual del estado contador. */}
            <h2>{contador}</h2>

            {/* Al hacer clic, React ejecuta la funcion sumar. */}
            <button onClick={sumar}>
                Click para Aumentar el contador
            </button>
            <br />
            <button onClick={restar}>
                Click Para disminuir el contador
            </button>
        </div>
    );
}

export default Nuevo;