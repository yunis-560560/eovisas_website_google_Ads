import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\DashBoardController::__invoke
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route '/admin'
 */
const DashBoardController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: DashBoardController.url(options),
    method: 'get',
})

DashBoardController.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\DashBoardController::__invoke
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route '/admin'
 */
DashBoardController.url = (options?: RouteQueryOptions) => {
    return DashBoardController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\DashBoardController::__invoke
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route '/admin'
 */
DashBoardController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: DashBoardController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\DashBoardController::__invoke
 * @see app/Http/Controllers/Backend/DashBoardController.php:16
 * @route '/admin'
 */
DashBoardController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: DashBoardController.url(options),
    method: 'head',
})
export default DashBoardController
