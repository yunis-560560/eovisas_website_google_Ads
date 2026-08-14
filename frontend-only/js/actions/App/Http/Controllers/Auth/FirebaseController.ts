import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Auth\FirebaseController::firebaseLogin
 * @see app/Http/Controllers/Auth/FirebaseController.php:15
 * @route '/firebase-login'
 */
export const firebaseLogin = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: firebaseLogin.url(options),
    method: 'post',
})

firebaseLogin.definition = {
    methods: ["post"],
    url: '/firebase-login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\FirebaseController::firebaseLogin
 * @see app/Http/Controllers/Auth/FirebaseController.php:15
 * @route '/firebase-login'
 */
firebaseLogin.url = (options?: RouteQueryOptions) => {
    return firebaseLogin.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\FirebaseController::firebaseLogin
 * @see app/Http/Controllers/Auth/FirebaseController.php:15
 * @route '/firebase-login'
 */
firebaseLogin.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: firebaseLogin.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Auth\FirebaseController::verifyFirebaseToken
 * @see app/Http/Controllers/Auth/FirebaseController.php:91
 * @route '/verify-firebase-token'
 */
export const verifyFirebaseToken = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyFirebaseToken.url(options),
    method: 'post',
})

verifyFirebaseToken.definition = {
    methods: ["post"],
    url: '/verify-firebase-token',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\FirebaseController::verifyFirebaseToken
 * @see app/Http/Controllers/Auth/FirebaseController.php:91
 * @route '/verify-firebase-token'
 */
verifyFirebaseToken.url = (options?: RouteQueryOptions) => {
    return verifyFirebaseToken.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\FirebaseController::verifyFirebaseToken
 * @see app/Http/Controllers/Auth/FirebaseController.php:91
 * @route '/verify-firebase-token'
 */
verifyFirebaseToken.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyFirebaseToken.url(options),
    method: 'post',
})
const FirebaseController = { firebaseLogin, verifyFirebaseToken }

export default FirebaseController
