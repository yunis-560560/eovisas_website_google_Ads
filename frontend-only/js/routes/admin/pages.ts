import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\PageController::pages
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route /admin/pages
 */
export const pages = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: pages.url(options),
    method: 'get',
})

pages.definition = {
    methods: ['get','head'],
    url: '\/admin\/pages',
}

/**
 * @see \App\Http\Controllers\Backend\PageController::pages
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route /admin/pages
 */
pages.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return pages.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\PageController::pages
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route /admin/pages
 */
pages.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: pages.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\PageController::pages
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route /admin/pages
 */
pages.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: pages.url(options),
    method: 'head',
})

export default pages
