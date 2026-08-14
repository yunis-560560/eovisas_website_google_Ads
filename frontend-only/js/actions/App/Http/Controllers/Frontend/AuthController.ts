import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\AuthController::checkPhoneExists
 * @see app/Http/Controllers/Frontend/AuthController.php:156
 * @route '/check-phone-exists'
 */
export const checkPhoneExists = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkPhoneExists.url(options),
    method: 'post',
})

checkPhoneExists.definition = {
    methods: ["post"],
    url: '/check-phone-exists',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::checkPhoneExists
 * @see app/Http/Controllers/Frontend/AuthController.php:156
 * @route '/check-phone-exists'
 */
checkPhoneExists.url = (options?: RouteQueryOptions) => {
    return checkPhoneExists.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::checkPhoneExists
 * @see app/Http/Controllers/Frontend/AuthController.php:156
 * @route '/check-phone-exists'
 */
checkPhoneExists.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkPhoneExists.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::showregisterForm
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route '/register'
 */
export const showregisterForm = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showregisterForm.url(options),
    method: 'get',
})

showregisterForm.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::showregisterForm
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route '/register'
 */
showregisterForm.url = (options?: RouteQueryOptions) => {
    return showregisterForm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::showregisterForm
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route '/register'
 */
showregisterForm.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showregisterForm.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\AuthController::showregisterForm
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route '/register'
 */
showregisterForm.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showregisterForm.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:254
 * @route '/register'
 */
export const register = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

register.definition = {
    methods: ["post"],
    url: '/register',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:254
 * @route '/register'
 */
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:254
 * @route '/register'
 */
register.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::sendOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:69
 * @route '/send-otp'
 */
export const sendOtp = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendOtp.url(options),
    method: 'post',
})

sendOtp.definition = {
    methods: ["post"],
    url: '/send-otp',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::sendOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:69
 * @route '/send-otp'
 */
sendOtp.url = (options?: RouteQueryOptions) => {
    return sendOtp.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::sendOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:69
 * @route '/send-otp'
 */
sendOtp.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendOtp.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::verifyOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:234
 * @route '/verify-otp'
 */
export const verifyOtp = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyOtp.url(options),
    method: 'post',
})

verifyOtp.definition = {
    methods: ["post"],
    url: '/verify-otp',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::verifyOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:234
 * @route '/verify-otp'
 */
verifyOtp.url = (options?: RouteQueryOptions) => {
    return verifyOtp.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::verifyOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:234
 * @route '/verify-otp'
 */
verifyOtp.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyOtp.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::showLoginForm
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route '/login'
 */
export const showLoginForm = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showLoginForm.url(options),
    method: 'get',
})

showLoginForm.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::showLoginForm
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route '/login'
 */
showLoginForm.url = (options?: RouteQueryOptions) => {
    return showLoginForm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::showLoginForm
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route '/login'
 */
showLoginForm.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showLoginForm.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\AuthController::showLoginForm
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route '/login'
 */
showLoginForm.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showLoginForm.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::login
 * @see app/Http/Controllers/Frontend/AuthController.php:311
 * @route '/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

login.definition = {
    methods: ["post"],
    url: '/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::login
 * @see app/Http/Controllers/Frontend/AuthController.php:311
 * @route '/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::login
 * @see app/Http/Controllers/Frontend/AuthController.php:311
 * @route '/login'
 */
login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:346
 * @route '/forget-password'
 */
export const forgetpasswordform = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forgetpasswordform.url(options),
    method: 'get',
})

forgetpasswordform.definition = {
    methods: ["get","head"],
    url: '/forget-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:346
 * @route '/forget-password'
 */
forgetpasswordform.url = (options?: RouteQueryOptions) => {
    return forgetpasswordform.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:346
 * @route '/forget-password'
 */
forgetpasswordform.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forgetpasswordform.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:346
 * @route '/forget-password'
 */
forgetpasswordform.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forgetpasswordform.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::sendpasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:165
 * @route '/forget-password'
 */
export const sendpasswordotp = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendpasswordotp.url(options),
    method: 'post',
})

sendpasswordotp.definition = {
    methods: ["post"],
    url: '/forget-password',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::sendpasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:165
 * @route '/forget-password'
 */
sendpasswordotp.url = (options?: RouteQueryOptions) => {
    return sendpasswordotp.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::sendpasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:165
 * @route '/forget-password'
 */
sendpasswordotp.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendpasswordotp.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::verifypasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:351
 * @route '/verifypasswordotp'
 */
export const verifypasswordotp = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifypasswordotp.url(options),
    method: 'post',
})

verifypasswordotp.definition = {
    methods: ["post"],
    url: '/verifypasswordotp',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::verifypasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:351
 * @route '/verifypasswordotp'
 */
verifypasswordotp.url = (options?: RouteQueryOptions) => {
    return verifypasswordotp.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::verifypasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:351
 * @route '/verifypasswordotp'
 */
verifypasswordotp.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifypasswordotp.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::changepassword
 * @see app/Http/Controllers/Frontend/AuthController.php:371
 * @route '/changepassword'
 */
export const changepassword = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: changepassword.url(options),
    method: 'post',
})

changepassword.definition = {
    methods: ["post"],
    url: '/changepassword',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::changepassword
 * @see app/Http/Controllers/Frontend/AuthController.php:371
 * @route '/changepassword'
 */
changepassword.url = (options?: RouteQueryOptions) => {
    return changepassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::changepassword
 * @see app/Http/Controllers/Frontend/AuthController.php:371
 * @route '/changepassword'
 */
changepassword.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: changepassword.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\AuthController::logout
 * @see app/Http/Controllers/Frontend/AuthController.php:298
 * @route '/logout'
 */
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\AuthController::logout
 * @see app/Http/Controllers/Frontend/AuthController.php:298
 * @route '/logout'
 */
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\AuthController::logout
 * @see app/Http/Controllers/Frontend/AuthController.php:298
 * @route '/logout'
 */
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})
const AuthController = { checkPhoneExists, showregisterForm, register, sendOtp, verifyOtp, showLoginForm, login, forgetpasswordform, sendpasswordotp, verifypasswordotp, changepassword, logout }

export default AuthController
