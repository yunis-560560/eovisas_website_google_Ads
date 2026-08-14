import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\TutorialsController::index
 * @see app/Http/Controllers/Backend/TutorialsController.php:14
 * @route '/admin/tutorials'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/tutorials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\TutorialsController::index
 * @see app/Http/Controllers/Backend/TutorialsController.php:14
 * @route '/admin/tutorials'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\TutorialsController::index
 * @see app/Http/Controllers/Backend/TutorialsController.php:14
 * @route '/admin/tutorials'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\TutorialsController::index
 * @see app/Http/Controllers/Backend/TutorialsController.php:14
 * @route '/admin/tutorials'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\TutorialsController::createoredit
 * @see app/Http/Controllers/Backend/TutorialsController.php:41
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
export const createoredit = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ["get","head"],
    url: '/admin/tutorials/add-edit/{uuid?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\TutorialsController::createoredit
 * @see app/Http/Controllers/Backend/TutorialsController.php:41
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
createoredit.url = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        uuid: args?.uuid,
                }

    return createoredit.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\TutorialsController::createoredit
 * @see app/Http/Controllers/Backend/TutorialsController.php:41
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
createoredit.get = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\TutorialsController::createoredit
 * @see app/Http/Controllers/Backend/TutorialsController.php:41
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
createoredit.head = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createoredit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\TutorialsController::storeorupdate
 * @see app/Http/Controllers/Backend/TutorialsController.php:63
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
export const storeorupdate = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ["post"],
    url: '/admin/tutorials/add-edit/{uuid?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\TutorialsController::storeorupdate
 * @see app/Http/Controllers/Backend/TutorialsController.php:63
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
storeorupdate.url = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        uuid: args?.uuid,
                }

    return storeorupdate.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\TutorialsController::storeorupdate
 * @see app/Http/Controllers/Backend/TutorialsController.php:63
 * @route '/admin/tutorials/add-edit/{uuid?}'
 */
storeorupdate.post = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\TutorialsController::deleteMethod
 * @see app/Http/Controllers/Backend/TutorialsController.php:80
 * @route '/admin/tutorials/delete/{uuid?}'
 */
export const deleteMethod = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/tutorials/delete/{uuid?}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Backend\TutorialsController::deleteMethod
 * @see app/Http/Controllers/Backend/TutorialsController.php:80
 * @route '/admin/tutorials/delete/{uuid?}'
 */
deleteMethod.url = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        uuid: args?.uuid,
                }

    return deleteMethod.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\TutorialsController::deleteMethod
 * @see app/Http/Controllers/Backend/TutorialsController.php:80
 * @route '/admin/tutorials/delete/{uuid?}'
 */
deleteMethod.delete = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})
const TutorialsController = { index, createoredit, storeorupdate, deleteMethod, delete: deleteMethod }

export default TutorialsController
