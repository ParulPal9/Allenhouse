
import {Link} from 'react-router-dom'
import NavBar from '../components/myNav'

function Home() {
return(
<>
<NavBar/>
<h1>Home Component</h1>
<Link to ="/about">About us </Link>


</>


)

}
export default Home