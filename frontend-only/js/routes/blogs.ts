import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\BlogController::blogs
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route /blogs
 */
export const blogs = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: blogs.url(options),
    method: 'get',
})

blogs.definition = {
    methods: ['get','head'],
    url: '\/blogs',
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::blogs
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route /blogs
 */
blogs.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return blogs.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::blogs
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route /blogs
 */
blogs.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: blogs.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\BlogController::blogs
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route /blogs
 */
blogs.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: blogs.url(options),
    method: 'head',
})

export default blogs
