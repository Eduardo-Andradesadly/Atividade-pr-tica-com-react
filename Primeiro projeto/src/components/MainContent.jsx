import './mainContent.css'
import tigre from "../images/transferir.jpg"

export function MainContent() {
    return (
        <div>
            <img className='image_lewis' src={tigre} alt="tigre" />
            <p> O tigre (Panthera tigris) é o maior felino do mundo. Ele pertence à mesma família dos leões, leopardos e onças (Felidae). 
                Vive principalmente na Ásia, em florestas, savanas e áreas pantanosas.
                Curiosidades:

                Cada tigre tem padrão de listras único, como digitais humanas.

                 O rugido do tigre pode ser ouvido a mais de 3 km de distância.

                 Tigres são bons nadadores e muitas vezes atravessam rios para caçar ou se mover pelo território.
            </p>
            
        </div>
    )
}