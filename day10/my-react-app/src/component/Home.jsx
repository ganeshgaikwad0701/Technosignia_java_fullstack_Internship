function Home(props) {
    return (
        <main>
            <h2>Welcome {props.name}</h2>

            <p>Course: {props.course}</p>

            <p>Year: {props.year}</p>
            <p>city : {props.city}</p>

            <p>college: {props.college}</p>


            <button>Get Started</button>
        </main>
    )
}

export default Home