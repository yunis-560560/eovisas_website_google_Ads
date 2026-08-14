import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\AuthController::logout
 * @see app/Http/Controllers/Backend/AuthController.php:83
 * @route /admin/admin/logout
 */
export const logout = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ['post'],
    url: '\/admin\/admin\/logout',
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::logout
 * @see app/Http/Controllers/Backend/AuthController.php:83
 * @route /admin/admin/logout
 */
logout.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return logout.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::logout
 * @see app/Http/Controllers/Backend/AuthController.php:83
 * @route /admin/admin/logout
 */
logout.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: logout.url(options),
    method: 'post',
})

export default logout
