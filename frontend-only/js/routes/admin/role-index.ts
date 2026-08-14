import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleIndex
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route /admin/role
 */
export const roleIndex = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: roleIndex.url(options),
    method: 'get',
})

roleIndex.definition = {
    methods: ['get','head'],
    url: '\/admin\/role',
}

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleIndex
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route /admin/role
 */
roleIndex.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return roleIndex.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleIndex
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route /admin/role
 */
roleIndex.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: roleIndex.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\RoleController::roleIndex
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route /admin/role
 */
roleIndex.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: roleIndex.url(options),
    method: 'head',
})

export default roleIndex
