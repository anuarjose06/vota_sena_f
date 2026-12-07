
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faHouse, faUsers, faUserPlus, faStar, faVoteYea, faChartColumn, faUser, faFile } from '@fortawesome/free-solid-svg-icons'


const menuBienestar = [
  {
    id: 'inicio',
    label: 'Inicio',
    icon: <FontAwesomeIcon icon={faHouse} />,
    url: '/Bienestar'
  },
  {
    id: 'aprendices',
    label: 'Aprendices',
    icon: <FontAwesomeIcon icon={faUsers} />,
    url: '/Bienestar/aprendices'
  },
  {
    id: 'postulaciones',
    label: 'Postulaciones',
    icon: <FontAwesomeIcon icon={faUserPlus} />,
    url: '/Bienestar/postulaciones'
  },
  {
    id: 'candidatos',
    label: 'Candidatos',
    icon: <FontAwesomeIcon icon={faStar} />,
    url: '/Bienestar/candidatos'
  },
  {
    id: 'votaciones',
    label: 'Votaciones',
    icon: <FontAwesomeIcon icon={faVoteYea} />,
    url: '/Bienestar/votaciones'
  },
  {
    id: 'resultados',
    label: 'Resultados',
    icon: <FontAwesomeIcon icon={faChartColumn} />,
    url: '/Bienestar/resultados'
  },
  {
    id: 'Acta',
    label: 'Acta',
    icon: <FontAwesomeIcon icon={faFile} />,
    url: '/Bienestar/acta'
  },
  {
    id: 'perfil',
    label: 'Perfil',
    icon: <FontAwesomeIcon icon={faUser} />,
    url: '/Bienestar/perfil'
  },
]

export default menuBienestar
