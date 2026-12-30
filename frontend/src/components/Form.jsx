import {useState} from 'react';
import api from '../api';
import {useNavigate} from 'react-router-dom';
import {ACCESS_TOKEN, REFRESH_TOKEN} from '../constants';
import '../styles/Form.css';
import LoadingIndicator from './LoadingIndicator';


function Form({route, method}) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const name = method === "login" ? "Login" : "Register";

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();

        try {
            const response = await api.post(route, {username, password});
            if (method === "login") {
                localStorage.setItem(ACCESS_TOKEN, response.data.access);
                localStorage.setItem(REFRESH_TOKEN, response.data.refresh);
                navigate('/')
            }else {
                navigate('/login')
            }
        } catch (error) {
            alert(error);
        } finally {
            setLoading(false);
        }
    }

    return <form onSubmit={handleSubmit} className = "form-container">
        <h1>{name}</h1>
        <input
            type="text"
            placeholder="Username"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
        />
        <input
            type="password"
            placeholder="Password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        {loading && <LoadingIndicator />}
        <button type="submit" className="form-button">
            {name}
        </button>


    </form>

}

export default Form;