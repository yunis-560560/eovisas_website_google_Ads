import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::sendpasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:115
 * @route /forget-password
 */
export const sendpasswordotp = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: sendpasswordotp.url(options),
    method: 'post',
})

sendpasswordotp.definition = {
    methods: ['post'],
    url: '\/forget-password',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::sendpasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:115
 * @route /forget-password
 */
sendpasswordotp.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return sendpasswordotp.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::sendpasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:115
 * @route /forget-password
 */
sendpasswordotp.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: sendpasswordotp.url(options),
    method: 'post',
})

export default sendpasswordotp
