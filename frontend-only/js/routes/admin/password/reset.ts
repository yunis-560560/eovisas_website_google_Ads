import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\AuthController::reset
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route /admin/forget-password
 */
export const reset = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: reset.url(options),
    method: 'get',
})

reset.definition = {
    methods: ['get','head'],
    url: '\/admin\/forget-password',
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::reset
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route /admin/forget-password
 */
reset.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return reset.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::reset
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route /admin/forget-password
 */
reset.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: reset.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\AuthController::reset
 * @see app/Http/Controllers/Backend/AuthController.php:18
 * @route /admin/forget-password
 */
reset.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: reset.url(options),
    method: 'head',
})

export default reset
