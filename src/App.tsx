import {personagens} from './assets.tsx'
import Form from './form.tsx'

function App() {

  const CSSProps = {
    background: `bg-[url('/src/assets/fundo.png')] 
    min-h-screen bg-cover bg-center 
    bg-black/40 bg-blend-darken
    flex justify-center item-center p-10 sm:max-h-screen `,

    base: `h-auto justify-center item-center bg-red-500 col-2 
    flex flex-col
    sm:flex-row`,

    character: `justify-center item-center bg-blue-500 flex m-4 p-4`,
    
    info: `justify-center item-center bg-blue-500 flex m-4 p-4`
  }
    return (
        <div className={CSSProps.background}>
          <div className={CSSProps.base}>
            <div className={CSSProps.character}>
              <img src={personagens.personagemVazio}/>
            </div>
            <div className={CSSProps.info}>
              <Form/>
            </div>
          </div>
        </div>
    )
}

export default App;