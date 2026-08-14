import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\AuthController::post
 * @see app/Http/Controllers/Backend/AuthController.php:47
 * @route /admin/forget-password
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
    url: '\/admin\/forget-password',
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::post
 * @see app/Http/Controllers/Backend/AuthController.php:47
 * @route /admin/forget-password
 */
post.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return post.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\AuthController::post
 * @see app/Http/Controllers/Backend/AuthController.php:47
 * @route /admin/forget-password
 */
post.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: post.url(options),
    method: 'post',
})

export default post
