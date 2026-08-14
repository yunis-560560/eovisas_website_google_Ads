import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\RoleController::index
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route '/admin/role'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/role',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\RoleController::index
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route '/admin/role'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\RoleController::index
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route '/admin/role'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\RoleController::index
 * @see app/Http/Controllers/Backend/RoleController.php:14
 * @route '/admin/role'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\RoleController::createUpdate
 * @see app/Http/Controllers/Backend/RoleController.php:46
 * @route '/admin/role'
 */
export const createUpdate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createUpdate.url(options),
    method: 'post',
})

createUpdate.definition = {
    methods: ["post"],
    url: '/admin/role',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\RoleController::createUpdate
 * @see app/Http/Controllers/Backend/RoleController.php:46
 * @route '/admin/role'
 */
createUpdate.url = (options?: RouteQueryOptions) => {
    return createUpdate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\RoleController::createUpdate
 * @see app/Http/Controllers/Backend/RoleController.php:46
 * @route '/admin/role'
 */
createUpdate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createUpdate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\RoleController::deleteMethod
 * @see app/Http/Controllers/Backend/RoleController.php:74
 * @route '/admin/role/{id}'
 */
export const deleteMethod = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/role/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Backend\RoleController::deleteMethod
 * @see app/Http/Controllers/Backend/RoleController.php:74
 * @route '/admin/role/{id}'
 */
deleteMethod.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return deleteMethod.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\RoleController::deleteMethod
 * @see app/Http/Controllers/Backend/RoleController.php:74
 * @route '/admin/role/{id}'
 */
deleteMethod.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})
const RoleController = { index, createUpdate, deleteMethod, delete: deleteMethod }

export default RoleController
