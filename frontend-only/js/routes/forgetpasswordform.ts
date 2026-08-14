import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route /forget-password
 */
export const forgetpasswordform = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: forgetpasswordform.url(options),
    method: 'get',
})

forgetpasswordform.definition = {
    methods: ['get','head'],
    url: '\/forget-password',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route /forget-password
 */
forgetpasswordform.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return forgetpasswordform.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route /forget-password
 */
forgetpasswordform.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: forgetpasswordform.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\AuthController::forgetpasswordform
 * @see app/Http/Controllers/Frontend/AuthController.php:306
 * @route /forget-password
 */
forgetpasswordform.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: forgetpasswordform.url(options),
    method: 'head',
})

export default forgetpasswordform
