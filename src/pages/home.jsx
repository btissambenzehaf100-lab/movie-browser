import { useEffect } from "react"
import { getPopular } from "../api/movies"

function Home() {
    useEffect(() => {
        getPopular().then(console.log)
    }, [])

    return <h1>Home page</h1>
}

export default Home