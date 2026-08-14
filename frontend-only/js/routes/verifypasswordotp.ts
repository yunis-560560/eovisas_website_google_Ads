import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::verifypasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:311
 * @route /verifypasswordotp
 */
export const verifypasswordotp = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: verifypasswordotp.url(options),
    method: 'post',
})

verifypasswordotp.definition = {
    methods: ['post'],
    url: '\/verifypasswordotp',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::verifypasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:311
 * @route /verifypasswordotp
 */
verifypasswordotp.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return verifypasswordotp.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::verifypasswordotp
 * @see app/Http/Controllers/Frontend/AuthController.php:311
 * @route /verifypasswordotp
 */
verifypasswordotp.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: verifypasswordotp.url(options),
    method: 'post',
})

export default verifypasswordotp
