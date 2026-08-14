import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userlogout
 * @see app/Http/Controllers/Frontend/AuthController.php:258
 * @route /logout
 */
export const userlogout = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userlogout.url(options),
    method: 'post',
})

userlogout.definition = {
    methods: ['post'],
    url: '\/logout',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userlogout
 * @see app/Http/Controllers/Frontend/AuthController.php:258
 * @route /logout
 */
userlogout.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return userlogout.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userlogout
 * @see app/Http/Controllers/Frontend/AuthController.php:258
 * @route /logout
 */
userlogout.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userlogout.url(options),
    method: 'post',
})

export default userlogout
