import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route /admin/login
 */
export const login = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ['get','head'],
    url: '\/admin\/login',
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route /admin/login
 */
login.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return login.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route /admin/login
 */
login.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: login.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\AuthController::login
 * @see app/Http/Controllers/Backend/AuthController.php:13
 * @route /admin/login
 */
login.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: login.url(options),
    method: 'head',
})

export default login
