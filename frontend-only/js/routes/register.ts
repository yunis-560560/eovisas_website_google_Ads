import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route /register
 */
export const register = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: register.url(options),
    method: 'get',
})

register.definition = {
    methods: ['get','head'],
    url: '\/register',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route /register
 */
register.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return register.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route /register
 */
register.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: register.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\AuthController::register
 * @see app/Http/Controllers/Frontend/AuthController.php:26
 * @route /register
 */
register.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: register.url(options),
    method: 'head',
})

export default register
