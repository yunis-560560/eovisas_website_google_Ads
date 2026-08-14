import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route '/admin/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/admin/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route '/admin/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route '/admin/login'
 */
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route '/admin/login'
 */
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route '/admin/forget-password'
 */
export const forgetPassword = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forgetPassword.url(options),
    method: 'get',
})

forgetPassword.definition = {
    methods: ["get","head"],
    url: '/admin/forget-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route '/admin/forget-password'
 */
forgetPassword.url = (options?: RouteQueryOptions) => {
    return forgetPassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route '/admin/forget-password'
 */
forgetPassword.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forgetPassword.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route '/admin/forget-password'
 */
forgetPassword.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forgetPassword.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\AuthController::resetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:23
 * @route '/admin/reset-password/{token}'
 */
export const resetPassword = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resetPassword.url(args, options),
    method: 'get',
})

resetPassword.definition = {
    methods: ["get","head"],
    url: '/admin/reset-password/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::resetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:23
 * @route '/admin/reset-password/{token}'
 */
resetPassword.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return resetPassword.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::resetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:23
 * @route '/admin/reset-password/{token}'
 */
resetPassword.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resetPassword.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\AuthController::resetPassword
 * @see app/Http/Controllers/Backend/AuthController.php:23
 * @route '/admin/reset-password/{token}'
 */
resetPassword.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: resetPassword.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\AuthController::loginPost
 * @see app/Http/Controllers/Backend/AuthController.php:31
 * @route '/admin/login'
 */
export const loginPost = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: loginPost.url(options),
    method: 'post',
})

loginPost.definition = {
    methods: ["post"],
    url: '/admin/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::loginPost
 * @see app/Http/Controllers/Backend/AuthController.php:31
 * @route '/admin/login'
 */
loginPost.url = (options?: RouteQueryOptions) => {
    return loginPost.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::loginPost
 * @see app/Http/Controllers/Backend/AuthController.php:31
 * @route '/admin/login'
 */
loginPost.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: loginPost.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPasswordPost
 * @see app/Http/Controllers/Backend/AuthController.php:47
 * @route '/admin/forget-password'
 */
export const forgetPasswordPost = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: forgetPasswordPost.url(options),
    method: 'post',
})

forgetPasswordPost.definition = {
    methods: ["post"],
    url: '/admin/forget-password',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPasswordPost
 * @see app/Http/Controllers/Backend/AuthController.php:47
 * @route '/admin/forget-password'
 */
forgetPasswordPost.url = (options?: RouteQueryOptions) => {
    return forgetPasswordPost.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::forgetPasswordPost
 * @see app/Http/Controllers/Backend/AuthController.php:47
 * @route '/admin/forget-password'
 */
forgetPasswordPost.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: forgetPasswordPost.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\AuthController::resetPasswordPost
 * @see app/Http/Controllers/Backend/AuthController.php:61
 * @route '/admin/reset-password'
 */
export const resetPasswordPost = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetPasswordPost.url(options),
    method: 'post',
})

resetPasswordPost.definition = {
    methods: ["post"],
    url: '/admin/reset-password',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::resetPasswordPost
 * @see app/Http/Controllers/Backend/AuthController.php:61
 * @route '/admin/reset-password'
 */
resetPasswordPost.url = (options?: RouteQueryOptions) => {
    return resetPasswordPost.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::resetPasswordPost
 * @see app/Http/Controllers/Backend/AuthController.php:61
 * @route '/admin/reset-password'
 */
resetPasswordPost.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetPasswordPost.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\AuthController::logout
 * @see app/Http/Controllers/Backend/AuthController.php:83
 * @route '/admin/admin/logout'
 */
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/admin/admin/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\AuthController::logout
 * @see app/Http/Controllers/Backend/AuthController.php:83
 * @route '/admin/admin/logout'
 */
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\AuthController::logout
 * @see app/Http/Controllers/Backend/AuthController.php:83
 * @route '/admin/admin/logout'
 */
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})
const AuthController = { login, forgetPassword, resetPassword, loginPost, forgetPasswordPost, resetPasswordPost, logout }

export default AuthController
