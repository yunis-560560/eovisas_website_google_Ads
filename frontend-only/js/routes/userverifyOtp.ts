import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userverifyOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:184
 * @route /verify-otp
 */
export const userverifyOtp = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userverifyOtp.url(options),
    method: 'post',
})

userverifyOtp.definition = {
    methods: ['post'],
    url: '\/verify-otp',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userverifyOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:184
 * @route /verify-otp
 */
userverifyOtp.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return userverifyOtp.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userverifyOtp
 * @see app/Http/Controllers/Frontend/AuthController.php:184
 * @route /verify-otp
 */
userverifyOtp.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userverifyOtp.url(options),
    method: 'post',
})

export default userverifyOtp
