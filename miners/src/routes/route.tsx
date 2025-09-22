import { Navigate, useRoutes } from 'react-router-dom';
import Login from "../page/Login"
import Signup from "../page/Login"

export default function Router() {
    return useRoutes([
        // Auth
        {
            path: 'auth',
            children: [
                {
                    path: 'login',
                    element: (
                        
                        <Login />

                    ),
                },

            ]
        }]);
}