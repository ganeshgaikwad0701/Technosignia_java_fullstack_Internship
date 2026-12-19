import { useParams } from 'react-router-dom';

function Students() {
    const { id } = useParams();

    return (
        <div>
            <h1>Students Page</h1>
            <h2>Student ID: {id}</h2>
        </div>
    );
}

export default Students;