import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faHeart,
    faGem,
    faHandFist,
    faShieldHalved,
    faBolt,
    faBrain,
    faStar,
    faRulerVertical,
    faWeightScale
} from '@fortawesome/free-solid-svg-icons';

const personagens = {
    personagemVazio: new URL("./assets/personagem_vazio.png", import.meta.url).href,

    humanoGuerreiro: new URL('./assets/guerreiro_humano.png', import.meta.url).href,
    humanoMago: new URL('./assets/mago_humano.png', import.meta.url).href,
    humanoArqueiro: new URL('./assets/humano_arqueiro.png', import.meta.url).href,

    elfoGuerreiro: new URL('./assets/elfo_guerreiro.png', import.meta.url).href,
    elfoMago: new URL('./assets/elfo_mago.png', import.meta.url).href,
    elfoArqueiro: new URL('./assets/elfo_arqueiro.png', import.meta.url).href,

    orcGuerreiro: new URL('./assets/orc_guerreiro.png', import.meta.url).href,
    orcMago: new URL('./assets/orc_mago.png', import.meta.url).href,
    orcArqueiro: new URL('./assets/orc_arqueiro.png', import.meta.url).href
}

const props = {
    vida: <FontAwesomeIcon icon={faHeart} />,
    mana: <FontAwesomeIcon icon={faGem} />,
    forca: <FontAwesomeIcon icon={faHandFist} />,
    resistencia: <FontAwesomeIcon icon={faShieldHalved} />,
    agilidade: <FontAwesomeIcon icon={faBolt} />,
    inteligencia: <FontAwesomeIcon icon={faBrain} />,
    nivel: <FontAwesomeIcon icon={faStar} />,
    altura: <FontAwesomeIcon icon={faRulerVertical} />,
    peso: <FontAwesomeIcon icon={faWeightScale} />
};

export {personagens, props};