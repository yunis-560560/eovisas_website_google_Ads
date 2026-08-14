import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CategoryController::category
 * @see app/Http/Controllers/Backend/CategoryController.php:26
 * @route /admin/category
 */
export const category = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: category.url(options),
    method: 'get',
})

category.definition = {
    methods: ['get','head'],
    url: '\/admin\/category',
}

/**
 * @see \App\Http\Controllers\Backend\CategoryController::category
 * @see app/Http/Controllers/Backend/CategoryController.php:26
 * @route /admin/category
 */
category.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return category.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CategoryController::category
 * @see app/Http/Controllers/Backend/CategoryController.php:26
 * @route /admin/category
 */
category.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: category.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\CategoryController::category
 * @see app/Http/Controllers/Backend/CategoryController.php:26
 * @route /admin/category
 */
category.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: category.url(options),
    method: 'head',
})

export default category
