import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::index
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route '/admin/requirements'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/requirements',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::index
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route '/admin/requirements'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::index
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route '/admin/requirements'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::index
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:12
 * @route '/admin/requirements'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::storeorupdate
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:27
 * @route '/admin/requirements/add-edit/{id?}'
 */
export const storeorupdate = (args?: { id?: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ["post"],
    url: '/admin/requirements/add-edit/{id?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::storeorupdate
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:27
 * @route '/admin/requirements/add-edit/{id?}'
 */
storeorupdate.url = (args?: { id?: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "id",
        ])

    const parsedArgs = {
                        id: args?.id,
                }

    return storeorupdate.definition.url
            .replace('{id?}', parsedArgs.id?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::storeorupdate
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:27
 * @route '/admin/requirements/add-edit/{id?}'
 */
storeorupdate.post = (args?: { id?: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::deleteMethod
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:46
 * @route '/admin/requirements/delete/{id}'
 */
export const deleteMethod = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/requirements/delete/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Backend\RequirmentContoller::deleteMethod
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:46
 * @route '/admin/requirements/delete/{id}'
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
* @see \App\Http\Controllers\Backend\RequirmentContoller::deleteMethod
 * @see app/Http/Controllers/Backend/RequirmentContoller.php:46
 * @route '/admin/requirements/delete/{id}'
 */
deleteMethod.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})
const RequirmentContoller = { index, storeorupdate, deleteMethod, delete: deleteMethod }

export default RequirmentContoller
