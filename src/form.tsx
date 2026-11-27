import { useState } from "react";

function generateCharacter(){
    const [character, setCharacter] = useState({
        nome: "",
        raca: 0,
        classe: 0,
        nivel: 1,
        vida: 0,
        mana: 0,
        altura: 0,
        peso: 0
    });

}

function Form(){
    const CSSProps = {
        inputText: `bg-white text-black border border-gray-400`
    }

    return(
        <form>
            <label>Nome</label>
            <input type="text" className={CSSProps.inputText} />
        </form>
    )


}

export default Form
