import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userregister
 * @see app/Http/Controllers/Frontend/AuthController.php:204
 * @route /register
 */
export const userregister = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userregister.url(options),
    method: 'post',
})

userregister.definition = {
    methods: ['post'],
    url: '\/register',
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userregister
 * @see app/Http/Controllers/Frontend/AuthController.php:204
 * @route /register
 */
userregister.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return userregister.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\AuthController::userregister
 * @see app/Http/Controllers/Frontend/AuthController.php:204
 * @route /register
 */
userregister.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: userregister.url(options),
    method: 'post',
})

export default userregister
