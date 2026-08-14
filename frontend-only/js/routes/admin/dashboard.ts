import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\DashBoardController::dashboard
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route /admin
 */
export const dashboard = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ['get','head'],
    url: '\/admin',
}

/**
 * @see \App\Http\Controllers\Backend\DashBoardController::dashboard
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route /admin
 */
dashboard.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return dashboard.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\DashBoardController::dashboard
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route /admin
 */
dashboard.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\DashBoardController::dashboard
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route /admin
 */
dashboard.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: dashboard.url(options),
    method: 'head',
})

export default dashboard
