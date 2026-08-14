import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\AuthController::post
 * @see app/Http/Controllers/Backend/AuthController.php:31
 * @route /admin/login
 */
export const post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: post.url(options),
    method: 'post',
})

post.definition = {
    methods: ['post'],
    url: '\/admin\/login',
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::post
 * @see app/Http/Controllers/Backend/AuthController.php:31
 * @route /admin/login
 */
post.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return post.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::post
 * @see app/Http/Controllers/Backend/AuthController.php:31
 * @route /admin/login
 */
post.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: post.url(options),
    method: 'post',
})

export default post
