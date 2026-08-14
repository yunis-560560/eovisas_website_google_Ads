import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userlogin
 * @see app/Http/Controllers/Frontend/AuthController.php:271
 * @route /login
 */
export const userlogin = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userlogin.url(options),
    method: 'post',
})

userlogin.definition = {
    methods: ['post'],
    url: '\/login',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userlogin
 * @see app/Http/Controllers/Frontend/AuthController.php:271
 * @route /login
 */
userlogin.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return userlogin.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userlogin
 * @see app/Http/Controllers/Frontend/AuthController.php:271
 * @route /login
 */
userlogin.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userlogin.url(options),
    method: 'post',
})

export default userlogin
