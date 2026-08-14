import GoogleController from './GoogleController'
import FirebaseController from './FirebaseController'
const Auth = {
    GoogleController: Object.assign(GoogleController, GoogleController),
FirebaseController: Object.assign(FirebaseController, FirebaseController),
}

export default Auth
