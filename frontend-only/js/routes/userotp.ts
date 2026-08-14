import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userotp
 * @see app/Http/Controllers/Frontend/AuthController.php:69
 * @route /send-otp
 */
export const userotp = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userotp.url(options),
    method: 'post',
})

userotp.definition = {
    methods: ['post'],
    url: '\/send-otp',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userotp
 * @see app/Http/Controllers/Frontend/AuthController.php:69
 * @route /send-otp
 */
userotp.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return userotp.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userotp
 * @see app/Http/Controllers/Frontend/AuthController.php:69
 * @route /send-otp
 */
userotp.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userotp.url(options),
    method: 'post',
})

export default userotp
