import Auth from './Auth'
import Frontend from './Frontend'
import Backend from './Backend'
import API from './API'
const Controllers = {
    Auth: Object.assign(Auth, Auth),
Frontend: Object.assign(Frontend, Frontend),
Backend: Object.assign(Backend, Backend),
API: Object.assign(API, API),
}

export default Controllers
